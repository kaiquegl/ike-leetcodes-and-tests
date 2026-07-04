import { expect, test } from "bun:test";
import { houseRobber } from "./house-robber";

test("houseRobber function is defined", () => {
  expect(typeof houseRobber).toEqual("function");
});

test("empty array returns 0", () => {
  expect(houseRobber([])).toEqual(0);
});

test("single house returns its value", () => {
  expect(houseRobber([1])).toEqual(1);
});

test("[1,2,3,1] returns 4", () => {
  expect(houseRobber([1, 2, 3, 1])).toEqual(4);
});

test("[2,7,9,3,1] returns 12", () => {
  expect(houseRobber([2, 7, 9, 3, 1])).toEqual(12);
});

test("two houses returns the higher value", () => {
  expect(houseRobber([2, 1])).toEqual(2);
});

test("all zeros returns 0", () => {
  expect(houseRobber([0, 0, 0])).toEqual(0);
});
