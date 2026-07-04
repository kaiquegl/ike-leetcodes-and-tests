# 7. Reverse Integer

**Difficulty:** Medium
**LeetCode:** [7. Reverse Integer](https://leetcode.com/problems/reverse-integer/)

## Description

Given a signed 32-bit integer `x`, return `x` with its digits reversed. If reversing `x` causes the value to go outside the signed 32-bit integer range `[-2^31, 2^31 - 1]`, then return `0`.

Assume the environment does not allow you to store 64-bit integers (signed or unsigned).

## Examples

**Example 1:**

```
Input: x = 123
Output: 321
```

**Example 2:**

```
Input: x = -123
Output: -321
```

**Example 3:**

```
Input: x = 120
Output: 21
```

**Example 4:**

```
Input: x = 1534236469
Output: 0
Explanation: The reversed integer 9646324351 is out of the 32-bit signed range.
```

## Constraints

- `-2^31 <= x <= 2^31 - 1`

## Implementation

- **File:** `reverse-integer.ts`
- **Function:** `reverseInteger(x: number): number`

## Approach

1. Remember the sign, then work with `Math.abs(x)` so every digit is positive.
2. Peel off the last digit with `% 10` and shrink the value with `Math.trunc(x / 10)`.
3. Build the reversed number as `reversed * 10 + digit`.
4. Before each step, check whether the next value would exceed 32-bit signed max; if so, return `0`.
5. Reapply the original sign at the end.

Using absolute value avoids negative remainders from `%` (e.g. `-2147483648 % 10` is `-8` in JavaScript) and correctly treats `INT_MIN` as overflow when reversed.

This runs in O(log n) time (number of digits) and O(1) space.

## Run tests

From the project root:

```bash
bun test src/004-reverse-integer/reverse-integer.test.js
```

Or use watch mode:

```bash
bun run start
```
