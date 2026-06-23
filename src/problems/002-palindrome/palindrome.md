# 125. Valid Palindrome

**Difficulty:** Easy  
**LeetCode:** [125. Valid Palindrome](https://leetcode.com/problems/valid-palindrome/)

## Description

A phrase is a **palindrome** if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.

Given a string `s`, return `true` if it is a palindrome, or `false` otherwise.

## Examples

**Example 1:**

```
Input: s = "A man, a plan, a canal: Panama"
Output: true
Explanation: "amanaplanacanalpanama" is a palindrome.
```

**Example 2:**

```
Input: s = "race a car"
Output: false
Explanation: "raceacar" is not a palindrome.
```

**Example 3:**

```
Input: s = " "
Output: true
Explanation: After removing non-alphanumeric characters, s is an empty string "" which is a palindrome.
```

## Constraints

- `1 <= s.length <= 2 * 10^5`
- `s` consists only of printable ASCII characters

## Implementation

- **File:** `panlindrome.ts`
- **Function:** `isPalindromeFn(s: string): boolean`

## Approach

1. Normalize the string by keeping only alphanumeric characters and converting them to lowercase.
2. Compare the normalized string with its reverse, or use two pointers from both ends moving inward.
3. If every pair of characters matches, return `true`; otherwise return `false`.

Two-pointer approach runs in O(n) time and O(1) extra space if you skip building a normalized copy and compare characters in place while skipping non-alphanumeric symbols.

## Run tests

From the project root:

```bash
bun test src/problems/002-palindrome/palindrome.test.js
```

Or use watch mode:

```bash
bun run start
```
