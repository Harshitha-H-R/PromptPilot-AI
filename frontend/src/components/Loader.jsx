function Loader() {
  return (
    <div className="flex items-center justify-center gap-3 rounded-3xl border border-cyan-400/20 bg-slate-900/70 px-6 py-5 shadow-[0_0_40px_rgba(34,211,238,0.15)]">
      <div className="relative h-5 w-5">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-cyan-400/30 border-t-cyan-300" />
      </div>
      <span className="text-sm font-medium text-slate-300">Crafting your optimized prompt…</span>
    </div>
  );
}

export default Loader;
