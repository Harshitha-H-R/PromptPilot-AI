import { Moon, Sun } from 'lucide-react';

function ThemeToggle({ darkMode, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="rounded-full border border-white/10 bg-white/10 p-2.5 text-slate-200 transition hover:-translate-y-0.5 hover:bg-white/20"
      aria-label="Toggle theme"
    >
      {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export default ThemeToggle;
