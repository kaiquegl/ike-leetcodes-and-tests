# 344. Reverse String

**Difficulty:** Easy  
**LeetCode:** [344. Reverse String](https://leetcode.com/problems/reverse-string/)

## Description

Write a function that reverses a string.

The input string is given as a single string value. Return the reversed string.

## Examples

**Example 1:**

```
Input: s = "abcd"
Output: "dcba"
```

**Example 2:**

```
Input: s = "  abcd"
Output: "dcba  "
```

Leading and trailing spaces are preserved; only the character order is reversed.

## Constraints

- `1 <= s.length <= 10^5`
- `s[i]` is a printable ASCII character

## Implementation

- **File:** `reverse-string.ts`
- **Function:** `reverseStringFn(str: string): string`

## Approach

Iterate over the string character by character and prepend each character to a new string. Each new character is placed before the accumulated result, which builds the reversed output in O(n) time and O(n) space.

An alternative one-liner uses `str.split("").reverse().join("")`, which is concise but allocates intermediate arrays.

## Run tests

From the project root:

```bash
bun test src/problems/001-reverse-string/reverse-string.test.js
```

Or use watch mode:

```bash
bun run start
```
