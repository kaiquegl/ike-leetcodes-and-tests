import { expect, test } from "bun:test";
import { reverseInteger } from "./reverse-integer";

test("reverseInteger function is defined", () => {
  expect(typeof reverseInteger).toEqual("function");
});

test("123 reverses to 321", () => {
  expect(reverseInteger(123)).toEqual(321);
});

test("-123 reverses to -321", () => {
  expect(reverseInteger(-123)).toEqual(-321);
});

test("120 reverses to 21", () => {
  expect(reverseInteger(120)).toEqual(21);
});

test("positive overflow returns 0", () => {
  expect(reverseInteger(1_534_236_469)).toEqual(0);
});

test("INT_MIN overflow returns 0", () => {
  expect(reverseInteger(-2_147_483_648)).toEqual(0);
});

test("single digit returns itself", () => {
  expect(reverseInteger(7)).toEqual(7);
});

test("zero returns zero", () => {
  expect(reverseInteger(0)).toEqual(0);
});
