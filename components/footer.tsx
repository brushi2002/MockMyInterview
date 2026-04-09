export function Footer() {
  return (
    <section className="px-6 pb-12">
      <div className="max-w-5xl mx-auto">
        <div className="rounded-3xl bg-foreground text-background px-8 py-16 sm:px-16 text-center flex flex-col items-center gap-6">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Ready to Ace Your Next Interview?
          </h2>
          <p className="text-background/70 text-lg max-w-xl leading-relaxed">
            We&apos;re building something special. MockMyInterview is coming soon
            — stay tuned for the launch.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-background/20 px-6 py-3 text-sm font-semibold">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
            </span>
            Coming Soon
          </div>
        </div>
        <div className="mt-12 flex items-center justify-between text-sm text-muted">
          <span>&copy; 2026 MockMyInterview</span>
        </div>
      </div>
    </section>
  );
}
