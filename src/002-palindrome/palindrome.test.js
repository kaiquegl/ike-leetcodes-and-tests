import { expect, test } from "bun:test";
import { isPalindromeFn } from "./palindrome";

test("palindrome function is defined", () => {
  expect(typeof isPalindromeFn).toEqual("function");
});

test('"aba" is a palindrome', () => {
  expect(isPalindromeFn("aba")).toBeTruthy();
});

test('" aba" is not a palindrome', () => {
  expect(isPalindromeFn(" aba")).toBeFalsy();
});

test('"aba " is not a palindrome', () => {
  expect(isPalindromeFn("aba ")).toBeFalsy();
});

test('"greetings" is not a palindrome', () => {
  expect(isPalindromeFn("greetings")).toBeFalsy();
});

test('"1000000001" a palindrome', () => {
  expect(isPalindromeFn("1000000001")).toBeTruthy();
});

test('"Fish hsif" is not a palindrome', () => {
  expect(isPalindromeFn("Fish hsif")).toBeFalsy();
});

test('"pennep" a palindrome', () => {
  expect(isPalindromeFn("pennep")).toBeTruthy();
});

// # Only if need to normalize the string
// test("A man, a plan, a canal: Panama", () => {
//   expect(isPalindromeFn("A man, a plan, a canal: Panama")).toBeTruthy();
// });
