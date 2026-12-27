/** Side a block slides in from. */
export type SlideFrom = "left" | "right" | "up" | "down";

/** Side for item `index` in a grid: outer columns come from their own side. */
export function sideFor(index: number, columns = 2): SlideFrom {
  const column = index % columns;
  if (columns % 2 === 1 && column === (columns - 1) / 2) return "up";
  return column < columns / 2 ? "left" : "right";
}
