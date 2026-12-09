// جلسه ۷ — npm scripts و lifecycle
// اجرا: npm run build

console.log("=== Build Script ===");
console.log("This is the build script");
console.log("Pre-build (lint) should have run first");
console.log("Post-build should run after this");

// شبیه‌سازی build
const steps = ["Compiling...", "Bundling...", "Optimizing...", "Done!"];
steps.forEach((step, i) => {
  setTimeout(() => console.log(`  ${i + 1}. ${step}`), i * 500);
});

setTimeout(() => console.log("\nSESSION-07-BUILD-OK"), 2500);
