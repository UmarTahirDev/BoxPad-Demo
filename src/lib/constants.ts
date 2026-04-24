/** Avatar color palette used across the application */
export const AVATAR_COLORS = [
  "#FF9800", "#4CAF50", "#2196F3", "#FFC107", "#009688",
  "#F44336", "#9C27B0", "#8BC34A", "#00BCD4", "#FF5722",
  "#607D8B", "#E91E63",
] as const;

/** Generate a random time string for chat display */
export function randomTime(index: number): string {
  const hours = 23 - Math.floor(index * 1.5);
  const mins = Math.floor(Math.random() * 60);
  return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}`;
}

/** Truncate text to a max length */
export function truncate(text: string, max: number): string {
  return text.length > max ? text.slice(0, max) + ".." : text;
}
