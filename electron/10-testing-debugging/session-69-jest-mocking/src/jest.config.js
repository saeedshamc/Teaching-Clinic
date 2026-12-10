module.exports = {
  testEnvironment: "node",
  testMatch: ["**/tests/**/*.test.js"],
  moduleNameMapper: {
    "^electron$": "<rootDir>/__mocks__/electron.js",
  },
  collectCoverageFrom: [
    "src/main/services/**/*.js",
    "!**/*.test.js",
  ],
};
