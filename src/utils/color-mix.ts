export function colorMix(
  colorOne: string,
  colorTwo: string,
  amount: number,
): string {
  return `color-mix(in oklch, {${colorOne}} ${100 - amount}%, ${colorTwo})`;
}

export function lighter(color: string, amount: number): string {
  return `color-mix(in oklch, {${color}} ${100 - amount}%, white)`;
}

export function darker(color: string, amount: number): string {
  return `color-mix(in oklch, {${color}} ${100 - amount}%, black)`;
}
