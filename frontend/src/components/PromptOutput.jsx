import { Copy, Trash2, Sparkles, FileText } from 'lucide-react';

function PromptOutput({ output, onCopy, onClear }) {
  if (!output) {
    return null;
  }

  const words = output.trim().split(/\s+/).filter(Boolean).length;
  const characters = output.length;

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-[0_0_50px_rgba(34,211,238,0.12)] backdrop-blur-xl sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-cyan-300">
          <Sparkles className="h-4 w-4" />
          <span className="text-sm font-semibold">Optimized Prompt</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCopy}
            className="rounded-full border border-white/10 bg-slate-900/70 p-2.5 text-slate-200 transition hover:-translate-y-0.5 hover:bg-slate-800"
            aria-label="Copy output"
          >
            <Copy className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClear}
            className="rounded-full border border-white/10 bg-slate-900/70 p-2.5 text-slate-200 transition hover:-translate-y-0.5 hover:bg-slate-800"
            aria-label="Clear output"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-sm leading-7 text-slate-200 shadow-inner">
        <p>{output}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-400">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
          <FileText className="h-4 w-4" />
          <span>Words: {words}</span>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
          <FileText className="h-4 w-4" />
          <span>Characters: {characters}</span>
        </div>
      </div>
    </div>
  );
}

export default PromptOutput;
