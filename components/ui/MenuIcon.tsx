/** Menu lines, or a cross when the menu is open. */
export function MenuIcon({ open = false }: { open?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
    </svg>
  );
}
