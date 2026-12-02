import { Expression } from "../include/parser.js";

/**
 * Exercise: Interpreters
 *
 * Write a function needParens(e: Expression): boolean that determines whether
 * parentheses would be needed when translating a given expression AST into
 * code (or, equivalently, whether the AST could have been produced from an
 * expression without parentheses).
 *
 * Assume the expression contains numbers and arithmetic operators +, -, *, /.
 *
 * Recall that operators are left-associative: in 2 + 3 + 5, the rightmost
 * operation is done last.
 *
 * type Expression = { kind: ’number’, value: number }
 * | { kind: ’operator’, operator: string, left: Expression, right: Expression }
 *
 * Consider how a few simple expressions with or without parentheses would be
 * represented as AST.
 */

export function needParens(e: Expression): boolean {
  if (e.kind === "number") return false;
  const as = isAddSub(e.operator);
  let leftNeedsParens = false;
  if (e.left.kind === "operator") leftNeedsParens = needParens(e.left) || (isAddSub(e.left.operator) && !as);
  let rightNeedsParens = false;
  if (e.right.kind === "operator") rightNeedsParens = needParens(e.right) || isAddSub(e.right.operator) || !as;
  return leftNeedsParens || rightNeedsParens;
}

function isAddSub(op: string): boolean {
  return op === "+" || op === "-";
}
