// اجرا: node --experimental-modules src/app.mjs
// یا اگر package.json type=module باشد: node src/app.mjs

import main, { greet, VERSION, add } from "./utils.js";

console.log("=== ES Modules ===");
console.log(`greet: ${greet("Electron")}`);
console.log(`VERSION: ${VERSION}`);
console.log(`add(5, 3): ${add(5, 3)}`);

main();

console.log("SESSION-04-MODULES-OK");
