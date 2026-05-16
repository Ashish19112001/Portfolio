export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      {/* aurora sweeps */}
      <div className="absolute inset-x-0 -top-1/2 h-[120vh] aurora-1 opacity-40" />
      <div className="absolute inset-x-0 -bottom-1/2 h-[120vh] aurora-2 opacity-30" />
      {/* orbs */}
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[var(--neon)] opacity-25 blur-[120px] animate-blob" />
      <div className="absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-[var(--neon-2)] opacity-25 blur-[140px] animate-blob" style={{ animationDelay: "3s" }} />
      <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-[var(--primary)] opacity-20 blur-[120px] animate-blob" style={{ animationDelay: "6s" }} />
      {/* subtle noise */}
      <div className="absolute inset-0 noise opacity-[0.04]" />
      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,oklch(0.10_0.03_280/0.65))]" />
    </div>
  );
}
