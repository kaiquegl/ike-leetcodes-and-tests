import { expect, test } from "bun:test";
import { reverseStringFn } from "./reverse-string";

test("Reverse function exists", () => {
  expect(reverseStringFn).toBeDefined();
});

test("Reverse reverses a string", () => {
  expect(reverseStringFn("abcd")).toEqual("dcba");
});

test("Reverse reverses a string", () => {
  expect(reverseStringFn("  abcd")).toEqual("dcba  ");
});
