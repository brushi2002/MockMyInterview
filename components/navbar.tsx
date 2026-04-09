export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-border backdrop-blur-md bg-background/80">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="text-lg font-semibold tracking-tight">
          MockMyInterview
        </span>
        <span className="text-sm font-medium text-accent">Coming Soon</span>
      </div>
    </nav>
  );
}
