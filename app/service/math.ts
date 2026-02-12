export function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateOperation(
    operation: string = "+",
    min: number = 1,
    max: number = 10
): string {
    const a = Math.floor(Math.random() * (max - min + 1)) + min;
    const b = Math.floor(Math.random() * (max - min + 1)) + min;
    return `${a} ${operation} ${b}`;
}