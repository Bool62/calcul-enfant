export function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateOperation(): string {
  const min = 0;
  const max = 5;
  return `${randomInt(min, max)} + ${randomInt(min, max)}`;
}