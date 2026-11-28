import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email aur password lazmi hain." },
        { status: 400 }
      );
    }

    const user = await db.user.findUnique({
      where: { email },
      include: { shop: true },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Galat email ya password." },
        { status: 401 }
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json(
        { error: "Galat email ya password." },
        { status: 401 }
      );
    }

    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role,
        shopId: user.shop?.id || null,
      },
      process.env.JWT_SECRET || "saddar-mall-super-secret-key-2026",
      { expiresIn: "7d" }
    );

    const res = NextResponse.json({
      success: true,
      message: "Login kamyab!",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        shop: user.shop,
      },
    });

    res.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return res;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Server masla hua." }, { status: 500 });
  }
}