# 198. House Robber

**Difficulty:** Medium
**LeetCode:** [198. House Robber](https://leetcode.com/problems/house-robber/)

## Description

You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed. The only constraint stopping you from robbing each of them is that **adjacent houses have security systems connected** — if two adjacent houses are broken into on the same night, the police will be alerted.

Given an integer array `numbers` representing the amount of money of each house, return the **maximum amount of money you can rob tonight** without alerting the police.

## Examples

**Example 1:**

```
Input: numbers = [1,2,3,1]
Output: 4
Explanation: Rob house 1 (money = 1) and then rob house 3 (money = 3).
Total amount = 1 + 3 = 4.
```

**Example 2:**

```
Input: numbers = [2,7,9,3,1]
Output: 12
Explanation: Rob house 1 (money = 2), rob house 3 (money = 9) and rob house 5 (money = 1).
Total amount = 2 + 9 + 1 = 12.
```

**Example 3:**

```
Input: numbers = [1]
Output: 1
```

## Constraints

- `0 <= numbers.length <= 100`
- `0 <= numbers[i] <= 400`

## Implementation

- **File:** `house-robber.ts`
- **Function:** `houseRobber(numbers: number[]): number`

## Approach

Use dynamic programming with two rolling variables:

1. Track the best total up to the previous house (`first`) and up to the current house (`higher`).
2. For each house, choose the max between skipping it (`higher`) or robbing it plus the best total from two houses back (`first + value`).
3. Shift the window forward and repeat.

This runs in O(n) time and O(1) space.

## Run tests

From the project root:

```bash
bun test src/003-house-robber/house-robber.test.js
```

Or use watch mode:

```bash
bun run start
```
