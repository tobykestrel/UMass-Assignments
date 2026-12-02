import { parseExpression } from "../include/parser.js";
import { needParens } from "./lab.js";

describe("needParens", () => {
  it("should return false for a single number", () => {
    const expr = parseExpression("42");
    expect(needParens(expr)).toBe(false);
  });

  it("should return false for a single operator", () => {
    const expr = parseExpression("1 + 2");
    expect(needParens(expr)).toBe(false);
  });

  it("should return false for an expression with no grouping", () => {
    const expr = parseExpression("1 + 2 * 3");
    expect(needParens(expr)).toBe(false);
  });

  it("should return false for addition with left grouping", () => {
    const expr = parseExpression("(1 + 2) + 3");
    expect(needParens(expr)).toBe(false);
  });

  it("should return true for addition with right grouping", () => {
    const expr = parseExpression("1 + (2 + 3)");
    expect(needParens(expr)).toBe(true);
  });

  it("should return true for division and multiplication with right grouping", () => {
    const expr = parseExpression("1 / (2 * 3)");
    expect(needParens(expr)).toBe(true);
  });

  it("should return true for addition and multiplication with left grouping", () => {
    const expr = parseExpression("(1 + 2) * 3");
    expect(needParens(expr)).toBe(true);
  });

  it("should return true when the grouping is a level deep", () => {
    const expr = parseExpression("1 + 2 * (3 + 4)");
    expect(needParens(expr)).toBe(true);
  });
});
