import sharp from "sharp";

export const compressImage = async (buffer) => {
  const compressedImage = await sharp(buffer)
    .resize(800)
    .webp({ quality: 80 })
    .toBuffer();

  return compressedImage;
};