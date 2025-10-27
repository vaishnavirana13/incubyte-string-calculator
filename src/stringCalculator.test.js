import { add } from "./stringCalculator.js";

describe("String Calculator TDD Kata", () => {
  test("should return 0 for an empty string", () => {
    expect(add("")).toBe(0);
  });

  test("should return number itself for single input", () => {
    expect(add("1")).toBe(1);
  });

  test("should return sum for two comma-separated numbers", () => {
    expect(add("1,2")).toBe(3);
  });

  test("should handle an unknown number of comma-separated numbers", () => {
    expect(add("1,2,3,4,5")).toBe(15);
  });

  test("should handle newlines as delimiters", () => {
    expect(add("1\n2,3")).toBe(6);
  });

  test("should support custom delimiter syntax", () => {
    expect(add("//;\n1;2")).toBe(3);
  });

  test("should throw error for negative numbers", () => {
    expect(() => add("1,-2,-3")).toThrow("negative numbers not allowed: -2,-3");
  });

  test("should ignore numbers greater than 1000", () => {
    expect(add("2,1001,6")).toBe(8);
  });

  test("should support delimiters of any length", () => {
    expect(add("//[***]\n1***2***3")).toBe(6);
  });

  test("should support multiple delimiters", () => {
    expect(add("//[*][%]\n1*2%3")).toBe(6);
  });
});
