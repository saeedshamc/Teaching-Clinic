# پاسخ پروژه جلسه ۷

```json
{
  "name": "scripts-manager",
  "version": "1.0.0",
  "type": "module",
  "main": "src/index.js",
  "scripts": {
    "start": "node src/index.js",
    "build": "node src/build.js",
    "test": "node src/test.js",
    "prebuild": "node -e \"console.log('Preparing build...')\"",
    "postbuild": "node -e \"console.log('Build finished!')\""
  },
  "dependencies": {
    "lodash": "^4.17.21"
  },
  "devDependencies": {
    "typescript": "^5.7.0"
  },
  "engines": {
    "node": ">=20"
  }
}
```

## src/build.js
```js
console.log("Building...");
setTimeout(() => console.log("Build complete!"), 500);
```

## src/test.js
```js
console.log("Running tests...");
const assert = (cond, msg) => { if (!cond) throw new Error(msg); };
assert(1 + 1 === 2, "math broken");
console.log("All tests passed!");
```

## src/index.js
```js
console.log("App started");
```

## اجرا
```bash
npm install
npm start
npm run build   # prebuild → build → postbuild
npm test
```
