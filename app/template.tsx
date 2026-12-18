/**
 * Pages render straight away. A fade wrapper here would keep the whole page
 * invisible until JavaScript loads, which delays the first paint.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
