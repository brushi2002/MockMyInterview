export function Hero() {
  return (
    <section className="pt-16 pb-12 flex items-center justify-center px-6">
      <div className="max-w-3xl text-center flex flex-col items-center gap-6">
        <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
          AI-Powered Interview Prep
        </span>
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight leading-tight">
          Nail Your Next Interview
        </h1>
        <p className="text-lg sm:text-xl text-muted max-w-2xl leading-relaxed">
          Practice with AI-generated questions tailored to your resume and target
          role. Record your voice and camera responses, then get instant,
          actionable feedback to sharpen your answers before the real thing.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm font-semibold">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
          </span>
          Coming Soon
        </div>
      </div>
    </section>
  );
}
