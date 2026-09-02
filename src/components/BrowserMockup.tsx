export function BrowserMockup() {
  return (
    <div className="relative animate-float-slow">
      {/* Glow atrás */}
      <div
        className="absolute -inset-8 rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, #8b7fd1 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-plum-deep shadow-2xl shadow-black/50">
        {/* Barra do navegador */}
        <div className="flex items-center gap-2 border-b border-white/10 bg-plum-soft px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-gold" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <div className="ml-3 flex-1 rounded-md bg-white/5 px-3 py-1 text-[11px] text-white/50">
            seunegocio.com.br
          </div>
        </div>

        {/* Conteúdo do "site" */}
        <div className="space-y-4 p-6">
          <div className="flex items-center justify-between">
            <div className="h-3 w-20 rounded-full bg-gold/80" />
            <div className="flex gap-2">
              <div className="h-2 w-10 rounded-full bg-white/20" />
              <div className="h-2 w-10 rounded-full bg-white/20" />
              <div className="h-2 w-10 rounded-full bg-white/20" />
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <div className="h-5 w-4/5 rounded-md bg-white/85" />
            <div className="h-5 w-3/5 rounded-md bg-violet-soft/90" />
          </div>

          <div className="space-y-2 pt-1">
            <div className="h-2 w-full rounded-full bg-white/15" />
            <div className="h-2 w-11/12 rounded-full bg-white/15" />
            <div className="h-2 w-2/3 rounded-full bg-white/15" />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <div className="h-9 w-28 rounded-lg bg-gold" />
            <div className="h-9 w-28 rounded-lg border border-white/20" />
          </div>

          <div className="grid grid-cols-3 gap-3 pt-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-3"
              >
                <div className="h-8 w-8 rounded-lg bg-violet-soft/40" />
                <div className="h-2 w-full rounded-full bg-white/25" />
                <div className="h-2 w-2/3 rounded-full bg-white/15" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Selo flutuante */}
      <div className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 text-gold">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-5 w-5" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <p className="text-sm font-semibold text-card-foreground">Site no ar</p>
          <p className="text-xs text-muted-foreground">vendendo 24h por dia</p>
        </div>
      </div>
    </div>
  );
}
