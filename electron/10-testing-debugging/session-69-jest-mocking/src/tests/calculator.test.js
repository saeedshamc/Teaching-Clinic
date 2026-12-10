const { add, multiply, debounce } = require("../src/main/services/calculator");

describe("calculator", () => {
  describe("add", () => {
    test("adds numbers", () => {
      expect(add(2, 3)).toBe(5);
      expect(add(-1, 1)).toBe(0);
    });

    test("throws on non-numbers", () => {
      expect(() => add("1", 2)).toThrow("numbers required");
    });
  });

  describe("multiply", () => {
    test("multiplies", () => {
      expect(multiply(3, 4)).toBe(12);
      expect(multiply(0, 100)).toBe(0);
    });
  });

  describe("debounce", () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    test("delays execution", () => {
      const fn = jest.fn();
      const debounced = debounce(fn, 100);
      debounced("a");
      debounced("b"); // overwrites "a"
      expect(fn).not.toHaveBeenCalled();
      jest.advanceTimersByTime(100);
      expect(fn).toHaveBeenCalledTimes(1);
      expect(fn).toHaveBeenCalledWith("b");
    });
  });
});
