/** Short status while the next route segment loads. Header and footer stay put. */
export default function Loading() {
  return (
    <div className="px-4 py-6" role="status" aria-live="polite">
      <p className="text-sm text-mist-dim">Loading</p>
    </div>
  );
}
