// A template (unlike layout) remounts on every navigation, which is what
// gives each route its own fade-in — the small detail that makes moving
// between pages feel like one continuous site rather than separate loads.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
