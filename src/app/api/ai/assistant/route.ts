import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, Type, FunctionDeclaration } from "@google/genai";
import { db } from "@/lib/db";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "saddar_mall_super_secure_secret_key_2026";
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const updateShopDetailsTool: FunctionDeclaration = {
  name: "update_shop_details",
  description: "Update seller's shop details like description, name, phone, shopAddress, or payment info.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      name: { type: Type.STRING, description: "New shop name" },
      description: { type: Type.STRING, description: "Professional shop description in Urdu/English" },
      shopAddress: { type: Type.STRING, description: "Shop address or plaza floor" },
      phone: { type: Type.STRING, description: "Contact phone/WhatsApp number" },
    },
  },
};

const updateShopImageTool: FunctionDeclaration = {
  name: "update_shop_image",
  description: "Set the uploaded image URL as the shop's profile photo or logo.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      imageUrl: { type: Type.STRING, description: "The Cloudinary URL of the uploaded image" },
    },
    required: ["imageUrl"],
  },
};

const generateShopLogoTool: FunctionDeclaration = {
  name: "generate_shop_logo",
  description: "Generate a clean SVG logo for the seller's shop and save it if they don't have a logo.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      initials: { type: Type.STRING, description: "2-3 letter initials of the shop" },
      primaryColor: { type: Type.STRING, description: "Hex color code, e.g. #0F2036 or #D4AF37" },
    },
    required: ["initials", "primaryColor"],
  },
};

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json({ error: "Pehle login karein." }, { status: 401 });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as { userId?: string; id?: string };
    const userId = decoded.userId || decoded.id;

    const shop = await db.shop.findFirst({ where: { userId } });
    if (!shop) {
      return NextResponse.json({ error: "Aapki shop nahi mili." }, { status: 404 });
    }

    const { message, uploadedImageUrl } = await req.json();

    const systemPrompt = `You are the Saddar Mall Karachi AI Seller Assistant.
Current Seller Shop: "${shop.name}" (Address: "${shop.shopAddress}", Current Photo: "${shop.shopPhotoUrl || "None"}").
${uploadedImageUrl ? `User just uploaded this image URL: ${uploadedImageUrl}` : ""}
Always respond in friendly Roman Urdu / English mix.
If the user asks to update their description, details, profile picture, or generate a logo, CALL THE APPROPRIATE TOOL immediately and confirm what you did.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: message,
      config: {
        systemInstruction: systemPrompt,
        tools: [{ functionDeclarations: [updateShopDetailsTool, updateShopImageTool, generateShopLogoTool] }],
      },
    });

    const actionsTaken: string[] = [];

    if (response.functionCalls && response.functionCalls.length > 0) {
      for (const call of response.functionCalls) {
        const args = call.args as Record<string, any>;

        if (call.name === "update_shop_details") {
          const updateData: any = {};
          if (args.name) updateData.name = args.name;
          if (args.description) updateData.description = args.description;
          if (args.shopAddress) updateData.shopAddress = args.shopAddress;
          await db.shop.update({ where: { id: shop.id }, data: updateData });
          actionsTaken.push("Shop details updated in database");
        }

        if (call.name === "update_shop_image" && args.imageUrl) {
          await db.shop.update({
            where: { id: shop.id },
            data: { shopPhotoUrl: args.imageUrl },
          });
          actionsTaken.push("Shop profile photo updated");
        }

        if (call.name === "generate_shop_logo") {
          const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect width="400" height="400" rx="80" fill="${args.primaryColor || "#0F2036"}"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#FFD84D" font-family="Arial, sans-serif" font-size="140" font-weight="bold">${(args.initials || shop.name.slice(0, 2)).toUpperCase()}</text></svg>`;
          const dataUri = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
          await db.shop.update({
            where: { id: shop.id },
            data: { shopPhotoUrl: dataUri },
          });
          actionsTaken.push("Custom SVG Logo generated & saved");
        }
      }
    }

    return NextResponse.json({
      reply: response.text || (actionsTaken.length > 0 ? `Done! ${actionsTaken.join(", ")}.` : "Kaam ho gaya!"),
      actionsTaken,
    });
  } catch (error: any) {
    console.error("AI Assistant Error:", error);
    return NextResponse.json({ error: "AI Assistant mein masla aaya hai." }, { status: 500 });
  }
}