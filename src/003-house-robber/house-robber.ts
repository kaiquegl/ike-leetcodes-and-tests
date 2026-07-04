export function houseRobber(numbers: number[]): number {
  const [firstValue, secondValue, ...rest] = numbers;

  if (secondValue === undefined) {
    return firstValue ?? 0;
  }

  let first = firstValue ?? 0;
  let higher = Math.max(first, secondValue);

  for (const value of rest) {
    const current = Math.max(higher, first + value);
    first = higher;
    higher = current;
  }

  return higher;
}
