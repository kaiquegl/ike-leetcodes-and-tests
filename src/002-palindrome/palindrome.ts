export function isPalindromeFn(str: string): boolean {
  // # Normalize the string
  // # ^ - Negative
  // # [a-z0-9] - Letter or a number
  // # g - Global - Not only the first match
  // const normalizedStr = str.toLowerCase().replace(/[^a-z0-9]/g, "");

  // # The fastest way to check if a string is a palindrome is to use the built-in reverse method
  //return str === str.split("").reverse().join("");

  // # Using every method
  // return str.split("").every((char, index) => char === str.at(-index - 1));

  // # Using two pointers approach, to avoid creating new strings or arrays
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}
