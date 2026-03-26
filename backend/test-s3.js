import { PutObjectCommand } from "@aws-sdk/client-s3";
import fs from "fs";

const buffer = fs.readFileSync("./test.jpg");

await s3.send(
  new PutObjectCommand({
    Bucket: process.env.AWS_BUCKET_NAME,
    Key: "test/test.jpg",
    Body: buffer,
    ContentType: "image/jpeg"
  })
);

console.log("Uploaded successfully");