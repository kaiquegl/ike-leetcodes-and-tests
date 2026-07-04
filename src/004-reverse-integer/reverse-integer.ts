const INT_MAX = 2 ** 31 - 1;

export function reverseInteger(x: number): number {
  const sign = x < 0 ? -1 : 1;
  let remaining = Math.abs(x);
  let reversed = 0;

  while (remaining !== 0) {
    const theLastDigit = remaining % 10;
    remaining = Math.trunc(remaining / 10);

    if (reversed > (INT_MAX - theLastDigit) / 10) {
      return 0;
    }

    reversed = reversed * 10 + theLastDigit;
  }

  return sign * reversed;
}

// to run the file, use: bun run src/004-reverse-integer/reverse-integer.ts 123
if (import.meta.main) {
  const x = Number(process.argv[2]);
  console.log(reverseInteger(x));
}
