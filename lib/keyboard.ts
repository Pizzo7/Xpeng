/** Next index for arrow, Home, and End keys. Returns null when the key is not a move. */
export function moveTabIndex(
  key: string,
  index: number,
  count: number,
): number | null {
  if (count <= 1) return null;
  if (key === "ArrowRight" || key === "ArrowDown") return (index + 1) % count;
  if (key === "ArrowLeft" || key === "ArrowUp") {
    return (index - 1 + count) % count;
  }
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  return null;
}
