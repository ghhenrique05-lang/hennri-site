// gen_favicon.cjs — run with: node scripts/gen_favicon.cjs
const { execSync } = require("child_process");
const path = require("path");

const src = path.resolve(__dirname, "../public/favicon_original.png");
const pub = path.resolve(__dirname, "../public");

console.log("Starting new favicon generation using sips...");

// 1. Crop to the bounding box of the symbol (102x58)
const cropped = path.join(pub, "favicon_cropped.png");
execSync(`sips -c 58 102 "${src}" --out "${cropped}"`);
console.log("1. Cropped to bounding box (102x58)");

// 2. Pad to a square of 102x102
const square = path.join(pub, "favicon_square.png");
execSync(`sips -p 102 102 "${cropped}" --out "${square}"`);
console.log("2. Padded to square (102x102)");

// 3. Pad further to add a generous margin.
// Let's pad it to 130x130. This will make the logo occupy ~78% of the square,
// providing a clean, professional margin on all sides.
const padded = path.join(pub, "favicon_padded.png");
execSync(`sips -p 130 130 "${square}" --out "${padded}"`);
console.log("3. Padded to 130x130 to make logo larger relative to canvas");

// 4. Generate the final files with high-quality resampling
execSync(`sips -z 256 256 "${padded}" --out "${pub}/favicon.png"`);
execSync(`sips -z 64 64 "${padded}" --out "${pub}/favicon-64x64.png"`);
execSync(`sips -z 32 32 "${padded}" --out "${pub}/favicon-32x32.png"`);
execSync(`sips -z 16 16 "${padded}" --out "${pub}/favicon-16x16.png"`);
console.log("4. Generated favicon.png (256x256), favicon-64x64.png, favicon-32x32.png, and favicon-16x16.png");

// 5. Clean up temporary files
try {
  execSync(`rm "${cropped}" "${square}" "${padded}"`);
} catch (e) {
  console.log("Temporary files cleanup skipped or failed:", e.message);
}

console.log("Favicon generation completed successfully!");
