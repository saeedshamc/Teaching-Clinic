// Mock fs before requiring the module under test
jest.mock("fs", () => ({
  readFileSync: jest.fn(),
  writeFileSync: jest.fn(),
  existsSync: jest.fn(),
  mkdirSync: jest.fn(),
}));

const fs = require("fs");
const { readConfig, writeConfig } = require("../src/main/services/file-service");

describe("file-service", () => {
  beforeEach(() => jest.clearAllMocks());

  describe("readConfig", () => {
    test("parses valid JSON", () => {
      fs.readFileSync.mockReturnValue('{"theme":"dark"}');
      const result = readConfig("/config.json");
      expect(result).toEqual({ theme: "dark" });
      expect(fs.readFileSync).toHaveBeenCalledWith("/config.json", "utf8");
    });

    test("returns error on invalid JSON", () => {
      fs.readFileSync.mockReturnValue("not json");
      const result = readConfig("/bad.json");
      expect(result.error).toBeDefined();
    });

    test("returns error on missing file", () => {
      fs.readFileSync.mockImplementation(() => { throw new Error("ENOENT"); });
      const result = readConfig("/missing.json");
      expect(result.error).toContain("ENOENT");
    });
  });

  describe("writeConfig", () => {
    test("writes JSON file", () => {
      fs.existsSync.mockReturnValue(true);
      writeConfig("/config.json", { theme: "light" });
      expect(fs.writeFileSync).toHaveBeenCalledWith(
        "/config.json",
        JSON.stringify({ theme: "light" }, null, 2)
      );
    });

    test("creates directory if missing", () => {
      fs.existsSync.mockReturnValue(false);
      writeConfig("/new/dir/config.json", {});
      expect(fs.mkdirSync).toHaveBeenCalledWith("/new/dir", { recursive: true });
    });
  });
});
