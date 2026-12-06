import sharp from "sharp";
import fs from "fs";

const input = "./public/logo.png";

async function buildAssets() {
  if (!fs.existsSync(input)) {
    console.error(
      "Pehle upar wali logo image ko public/logo.png ke naam se save karein!",
    );
    return;
  }

  // 1. WebP (Fast loading website logo)
  await sharp(input)
    .resize(512, 512)
    .webp({ quality: 90 })
    .toFile("./public/logo.webp");

  // 2. Favicon PNG (48x48)
  await sharp(input).resize(48, 48).png().toFile("./public/favicon.png");

  // 3. Favicon ICO (32x32)
  await sharp(input).resize(32, 32).png().toFile("./public/favicon.ico");

  // 4. Apple Touch Icon (180x180)
  await sharp(input)
    .resize(180, 180)
    .png()
    .toFile("./public/apple-touch-icon.png");

  // 5. Google Business Profile (720x720)
  await sharp(input).resize(720, 720).png().toFile("./public/logo-gbp.png");

  console.log("Tamam logo files public/ folder mein ban gayi hain!");
}

buildAssets();
