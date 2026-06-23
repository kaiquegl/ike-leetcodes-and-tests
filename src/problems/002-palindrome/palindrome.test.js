import { expect, test } from "bun:test";
import { palindromeFn } from "./palindrome";

test("palindrome function is defined", () => {
  expect(typeof palindromeFn).toEqual("function");
});

test('"aba" is a palindrome', () => {
  expect(palindromeFn("aba")).toBeTruthy();
});

test('" aba" is not a palindrome', () => {
  expect(palindromeFn(" aba")).toBeFalsy();
});

test('"aba " is not a palindrome', () => {
  expect(palindromeFn("aba ")).toBeFalsy();
});

test('"greetings" is not a palindrome', () => {
  expect(palindromeFn("greetings")).toBeFalsy();
});

test('"1000000001" a palindrome', () => {
  expect(palindromeFn("1000000001")).toBeTruthy();
});

test('"Fish hsif" is not a palindrome', () => {
  expect(palindromeFn("Fish hsif")).toBeFalsy();
});

test('"pennep" a palindrome', () => {
  expect(palindromeFn("pennep")).toBeTruthy();
});
