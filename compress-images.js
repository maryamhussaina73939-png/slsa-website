const fs = require("fs"), path = require("path");
const sharp = require("sharp");
const dir = "public/images";
const MAX = 1920;
(async () => {
  for (const name of fs.readdirSync(dir)) {
    const file = path.join(dir, name);
    if (!/\.(jpe?g|png)$/i.test(name) || /^(og-image|basheer)/i.test(name)) continue;
    const before = fs.statSync(file).size;
    if (before < 400 * 1024) continue;
    const isPng = /\.png$/i.test(name);
    const img = sharp(file).rotate().resize({ width: MAX, withoutEnlargement: true });
    const buf = isPng
      ? await img.png({ compressionLevel: 9, palette: true }).toBuffer()
      : await img.jpeg({ quality: 80, mozjpeg: true }).toBuffer();
    if (buf.length < before) {
      fs.writeFileSync(file, buf);
      console.log(name, (before / 1048576).toFixed(1) + " MB ->", (buf.length / 1048576).toFixed(2) + " MB");
    }
  }
  console.log("Done");
})();