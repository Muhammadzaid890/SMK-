import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadToCloudinary(
  file: File | null,
  folder: string
): Promise<string | null> {
  if (!file || typeof file === "string" || file.size === 0) return null;

  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: `saddar-mall/${folder}`,
          resource_type: "auto",
        },
        (error, result) => {
          if (error) {
            console.error("Cloudinary upload error:", error);
            resolve(null);
          } else {
            resolve(result?.secure_url || null);
          }
        }
      );
      uploadStream.end(buffer);
    });
  } catch (error) {
    console.error("File buffer error:", error);
    return null;
  }
}

export default cloudinary;