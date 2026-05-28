// Generates favicon with proper padding using sharp or canvas
// Falls back to sips-based approach if dependencies unavailable

const { execSync } = require("child_process");
const path = require("path");
const fs = require("fs");

const src = path.resolve(__dirname, "../public/favicon.png");
const outDir = path.resolve(__dirname, "../public");

// Logo is 613x284. We'll create a 613x613 canvas with the logo centered
// vertically, then resize to 32x32 and 16x16.
// Using Python's Pillow if available, otherwise sips with padding.

const pythonScript = `
import sys
try:
    from PIL import Image
except ImportError:
    sys.exit(1)

img = Image.open("${src.replace(/\\/g, "/")}")
w, h = img.size
size = max(w, h)
square = Image.new("RGBA", (size, size), (0, 0, 0, 0))
x = (size - w) // 2
y = (size - h) // 2
square.paste(img, (x, y), img if img.mode == 'RGBA' else None)
square.save("${outDir.replace(/\\/g, "/")}/favicon_padded.png")
square.resize((32, 32), Image.LANCZOS).save("${outDir.replace(/\\/g, "/")}/favicon-32x32.png")
square.resize((16, 16), Image.LANCZOS).save("${outDir.replace(/\\/g, "/")}/favicon-16x16.png")
print("done")
`;

const scriptPath = path.join(outDir, "_gen_fav.py");
fs.writeFileSync(scriptPath, pythonScript);

try {
  const result = execSync(`python3 "${scriptPath}"`, { encoding: "utf8" });
  console.log("Favicon generated with Pillow:", result.trim());
} catch (e) {
  console.log("Pillow not available, using sips fallback with padding...");
  // sips can pad: use -p to set canvas size, centering the image
  // sips -p height width (pads to given canvas, centers content)
  execSync(`sips -p 613 613 "${src}" --out "${outDir}/favicon_padded.png"`);
  execSync(`sips -z 32 32 "${outDir}/favicon_padded.png" --out "${outDir}/favicon-32x32.png"`);
  execSync(`sips -z 16 16 "${outDir}/favicon_padded.png" --out "${outDir}/favicon-16x16.png"`);
  console.log("Favicon generated with sips padding.");
} finally {
  if (fs.existsSync(scriptPath)) fs.unlinkSync(scriptPath);
}
