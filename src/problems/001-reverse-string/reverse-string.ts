export function reverseStringFn(str: string): string {
  // # The fastest way to reverse a string is to use the built-in reverse method
  // return str.split("").reverse().join("");

  // # Using a for loop
  let reservedStr = "";

  for (const char of str) {
    reservedStr = char + reservedStr;
  }

  return reservedStr;
}
