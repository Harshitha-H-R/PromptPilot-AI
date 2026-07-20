import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Copy, Sparkles, Brain, Wand2, ShieldCheck, Rocket } from 'lucide-react';

import Header from './components/Header';
import PromptForm from './components/PromptForm';
import PromptOutput from './components/PromptOutput';
import Loader from './components/Loader';
import { generatePrompt } from './api/promptService';

const featureCards = [
  {
    icon: Brain,
    title: 'Prompt engineering',
    desc: 'Transform ideas into AI-ready instructions.',
  },
  {
    icon: Wand2,
    title: 'Multiple optimization levels',
    desc: 'Basic to expert precision for any task.',
  },
  {
    icon: ShieldCheck,
    title: 'Category-specific optimization',
    desc: 'Tailored prompts for coding, marketing, research, and more.',
  },
];

function App() {
  const [prompt, setPrompt] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [optimizationLevel, setOptimizationLevel] = useState('advanced');
  const [category, setCategory] = useState('general');

  const themeClass = useMemo(
    () => (darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'),
    [darkMode],
  );

  const cardClass = useMemo(
    () =>
      darkMode
        ? 'border-white/10 bg-white/10 text-slate-100 shadow-[0_0_40px_rgba(15,23,42,0.35)]'
        : 'border-slate-200 bg-white/70 text-slate-900 shadow-[0_0_35px_rgba(15,23,42,0.06)]',
    [darkMode],
  );

  const showToast = (type, message) => {
    setToast({ type, message });
    window.setTimeout(() => setToast(null), 2400);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!prompt.trim()) {
      showToast('error', 'Please enter your request first.');
      return;
    }

    setLoading(true);
    setOutput('');

    try {
      const response = await generatePrompt(prompt, optimizationLevel, category);
      setOutput(response.response || 'No response received.');
      showToast('success', 'Prompt optimized successfully.');
    } catch (error) {
      const message = error?.response?.data?.detail || 'Unable to reach the backend. Please try again.';
      showToast('error', message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!output) return;

    try {
      await navigator.clipboard.writeText(output);
      showToast('copy', 'Copied to clipboard.');
    } catch {
      showToast('error', 'Copy failed.');
    }
  };

  const handleClear = () => {
    setOutput('');
    setPrompt('');
    showToast('copy', 'Cleared the request and output.');
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${themeClass}`}>
      <Header darkMode={darkMode} onToggleTheme={() => setDarkMode((value) => !value)} />

      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <section className="relative overflow-hidden rounded-[2rem] border border-white/10 p-6 sm:p-8 lg:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(167,139,250,0.22),_transparent_40%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-2 text-sm font-medium text-cyan-300">
                <Sparkles className="h-4 w-4" />
                Professional prompt engineering for AI models
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                  Transform ideas into AI-ready prompts.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-400">
                  PromptPilot optimizes your requests into powerful prompts for any AI model. Never answer questions directly—always engineer better prompts.
                </p>
              </div>

              <div className={`rounded-[1.5rem] border p-5 backdrop-blur-xl ${cardClass}`}>
                <PromptForm 
                  value={prompt} 
                  onChange={setPrompt} 
                  onSubmit={handleSubmit} 
                  loading={loading}
                  optimizationLevel={optimizationLevel}
                  onOptimizationChange={setOptimizationLevel}
                  category={category}
                  onCategoryChange={setCategory}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              <div className={`rounded-[2rem] border p-5 backdrop-blur-xl ${cardClass}`}>
                <div className="mb-4 flex items-center gap-2 text-cyan-300">
                  <Rocket className="h-5 w-5" />
                  <span className="text-sm font-semibold">Optimized Prompt</span>
                </div>
                {loading ? (
                  <Loader />
                ) : (
                  <div className="rounded-[1.5rem] border border-dashed border-white/10 bg-slate-950/60 p-5 text-sm leading-7 text-slate-400">
                    {output ? (
                      <p className="text-slate-200">{output}</p>
                    ) : (
                      <p>Enter your request above and select optimization level and category to generate a professional prompt ready for any AI model.</p>
                    )}
                  </div>
                )}
              </div>

              <div className={`rounded-[2rem] border p-5 backdrop-blur-xl ${cardClass}`}>
                <div className="grid gap-3 sm:grid-cols-3">
                  {featureCards.map((feature) => {
                    const Icon = feature.icon;
                    return (
                      <div key={feature.title} className="rounded-2xl border border-white/10 bg-slate-950/50 p-3 text-left">
                        <Icon className="mb-2 h-4 w-4 text-cyan-300" />
                        <h3 className="text-sm font-semibold">{feature.title}</h3>
                        <p className="mt-1 text-xs leading-6 text-slate-400">{feature.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className={`rounded-[2rem] border p-6 backdrop-blur-xl ${cardClass}`}>
            <h2 className="text-2xl font-semibold">Your optimized prompt</h2>
            <p className="mt-2 text-sm leading-7 text-slate-400">
              Copy this prompt and paste it into any AI model to get professional-quality results.
            </p>
            <div className="mt-6">
              <PromptOutput output={output} onCopy={handleCopy} onClear={handleClear} />
            </div>
          </div>

          <div className={`rounded-[2rem] border p-6 backdrop-blur-xl ${cardClass}`}>
            <h2 className="text-2xl font-semibold">How it works</h2>
            <div className="mt-5 space-y-3">
              {[
                'Transform rough ideas into structured AI prompts',
                'Choose optimization level and category for precision',
                'Copy and use immediately with ChatGPT, Claude, or any AI',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-950/50 p-3 text-sm text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
        PromptPilot: Professional prompt engineering for AI models.
      </footer>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-2xl ${
              toast.type === 'success'
                ? 'border-emerald-400/20 bg-emerald-500/10 text-emerald-300'
                : toast.type === 'copy'
                  ? 'border-cyan-400/20 bg-cyan-500/10 text-cyan-300'
                  : 'border-rose-400/20 bg-rose-500/10 text-rose-300'
            }`}
          >
            {toast.type === 'success' ? <CheckCircle2 className="h-4 w-4" /> : toast.type === 'copy' ? <Copy className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
