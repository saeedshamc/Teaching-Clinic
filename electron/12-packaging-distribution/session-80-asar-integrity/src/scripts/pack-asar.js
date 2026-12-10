// Pack the app into an ASAR archive for inspection.
const asar = require("@electron/asar");
const path = require("path");
const fs = require("fs");

const appDir = path.join(__dirname, "..", "src");
const outputAsar = path.join(__dirname, "..", "dist", "app.asar");

// Ensure output dir exists
fs.mkdirSync(path.dirname(outputAsar), { recursive: true });

// Pack
asar.createPackage(appDir, outputAsar)
  .then(() => {
    console.log(`Packed: ${outputAsar}`);
    // List contents
    return asar.listPackage(outputAsar);
  })
  .then((files) => {
    console.log(`\nContents (${files.length} files):`);
    files.slice(0, 20).forEach(f => console.log(`  ${f}`));
    if (files.length > 20) console.log(`  ... and ${files.length - 20} more`);
  })
  .catch(err => {
    console.error("ASAR pack failed:", err);
    process.exit(1);
  });
