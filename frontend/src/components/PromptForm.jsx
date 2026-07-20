import { ArrowRight, Sparkles } from 'lucide-react';

const OPTIMIZATION_LEVELS = [
  { value: 'basic', label: 'Basic', description: 'Simple & straightforward' },
  { value: 'advanced', label: 'Advanced', description: 'Detailed & structured' },
  { value: 'expert', label: 'Expert', description: 'Comprehensive & nuanced' },
];

const CATEGORIES = [
  { value: 'coding', label: 'Coding', emoji: '💻' },
  { value: 'marketing', label: 'Marketing', emoji: '📱' },
  { value: 'academic', label: 'Academic', emoji: '📚' },
  { value: 'research', label: 'Research', emoji: '🔬' },
  { value: 'creative_writing', label: 'Creative', emoji: '✍️' },
  { value: 'business', label: 'Business', emoji: '💼' },
  { value: 'general', label: 'General', emoji: '⚡' },
];

function PromptForm({ value, onChange, onSubmit, loading, optimizationLevel, onOptimizationChange, category, onCategoryChange }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block text-sm font-medium text-slate-300">
        Describe what you want your AI prompt to achieve
      </label>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={6}
        placeholder="Example: Create a concise product launch prompt for a B2B SaaS landing page targeting startup founders..."
        className="min-h-[180px] w-full rounded-3xl border border-white/10 bg-slate-900/70 px-5 py-4 text-base text-slate-100 shadow-[0_0_40px_rgba(15,23,42,0.4)] outline-none ring-0 transition focus:border-cyan-400/50 focus:bg-slate-900"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
            Optimization Level
          </label>
          <div className="space-y-2">
            {OPTIMIZATION_LEVELS.map((level) => (
              <button
                key={level.value}
                type="button"
                onClick={() => onOptimizationChange(level.value)}
                className={`w-full rounded-2xl border px-3 py-2 text-left text-sm transition ${
                  optimizationLevel === level.value
                    ? 'border-cyan-400/50 bg-cyan-500/10 text-cyan-200'
                    : 'border-white/10 bg-slate-900/50 text-slate-300 hover:border-white/20'
                }`}
              >
                <div className="font-medium">{level.label}</div>
                <div className="text-xs text-slate-400">{level.description}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
            Category
          </label>
          <div className="grid grid-cols-3 gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => onCategoryChange(cat.value)}
                className={`rounded-2xl border px-2 py-3 text-center text-xs transition ${
                  category === cat.value
                    ? 'border-cyan-400/50 bg-cyan-500/10 text-cyan-200'
                    : 'border-white/10 bg-slate-900/50 text-slate-300 hover:border-white/20'
                }`}
                title={cat.label}
              >
                <div className="text-lg">{cat.emoji}</div>
                <div className="mt-1 line-clamp-1 text-xs font-medium">{cat.label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-400">
          PromptPilot generates AI-ready prompts, not direct answers.
        </p>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:shadow-cyan-400/30 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? 'Optimizing...' : 'Generate Optimized Prompt'}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

export default PromptForm;
