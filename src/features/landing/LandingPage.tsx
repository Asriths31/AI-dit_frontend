import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <div className="space-y-24">
      {/* 1. Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-10 text-center relative">
        {/* Subtle background glow */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="space-y-6"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-semibold tracking-wide uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Product Hunt Launch Special
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl font-display font-extrabold text-slate-900 tracking-tight leading-[1.1] max-w-4xl mx-auto"
          >
            Stop Overpaying for <span className="text-indigo-600">AI Subscriptions</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed"
          >
            Audit your team's spend on Cursor, Copilot, ChatGPT, Claude, and APIs in 2 minutes. Reveal duplicate seats, plan mismatches, and cheaper alternative developer setups.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => navigate('/audit')}
              className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white font-semibold rounded-2xl hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 active:scale-[0.98] transition-all duration-200 inline-flex items-center justify-center gap-2 text-base shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/25"
            >
              Analyze My AI Spend
              <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 font-semibold rounded-2xl hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100 active:scale-[0.98] transition-all duration-200 inline-flex items-center justify-center gap-2 text-base"
            >
              Learn More
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-6 pt-4 text-xs text-slate-400 font-medium"
          >
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" /> Secure Deterministic Audit
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
            <span>Takes under 2 mins</span>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. Trust Indicators */}
      <section className="max-w-7xl mx-auto px-6 border-y border-slate-100 py-10">
        <p className="text-center text-xs font-semibold tracking-wider text-slate-400 uppercase mb-8">
          Trusted by engineers & developers from fast-growing startups
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8 grayscale opacity-50 select-none">
          <span className="font-display font-bold text-2xl tracking-tighter text-slate-800">Vercel</span>
          <span className="font-display font-extrabold text-2xl tracking-tight text-slate-800">Linear</span>
          <span className="font-display font-black text-2xl tracking-tighter text-slate-800">stripe</span>
          <span className="font-display font-medium text-2xl tracking-wide text-slate-800">clerk</span>
          <span className="font-display font-semibold text-2xl tracking-tight text-slate-800">Retool</span>
        </div>
      </section>

      {/* 3. How It Works */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-6 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900">
            How The Spend Audit Works
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Zero credentials. No complex API hookups. Get direct insights using our deterministic CFO pricing models.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: '01',
              title: 'Specify Your Tools',
              description: 'Select Cursor, Claude, ChatGPT, or APIs. Input seat count and active subscription tiers.',
              color: 'text-indigo-600 bg-indigo-50 border-indigo-100',
            },
            {
              step: '02',
              title: 'Calculates Recommendations',
              description: 'Our engine parses plans against seat thresholds, redundant subscriptions, and model tiers.',
              color: 'text-indigo-600 bg-indigo-50 border-indigo-100',
            },
            {
              step: '03',
              title: 'Get Cost Reduction Plan',
              description: 'Receive an interactive dashboard summarizing monthly/annual savings, public URLs, and AI summary.',
              color: 'text-indigo-600 bg-indigo-50 border-indigo-100',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="relative bg-white border border-slate-200/60 rounded-3xl p-8 hover:shadow-soft hover:border-slate-300/60 transition-all duration-300 flex flex-col gap-6"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-display font-extrabold text-lg ${item.color}`}>
                {item.step}
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-slate-900 text-lg">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Savings Examples */}
      <section id="savings-examples" className="max-w-6xl mx-auto px-6 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900">
            Real Startup Savings Examples
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            See how engineering teams restructure subscriptions to capture immediate cash improvements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Example 1 */}
          <div className="bg-white border border-slate-200/60 rounded-3xl p-8 hover:shadow-soft transition-all duration-300 space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <span className="px-2.5 py-1 bg-amber-50 border border-amber-100 text-amber-800 rounded-lg text-xs font-semibold">
                  Seed Stage Startup
                </span>
                <h3 className="font-display font-bold text-lg text-slate-800 mt-2">15-Person Engineering Team</h3>
              </div>
              <div className="text-right">
                <div className="text-2xl font-display font-extrabold text-indigo-600">34% Savings</div>
                <div className="text-xs text-slate-400 font-semibold">$5,160 / yr saved</div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-sm border-b border-slate-50 pb-2">
                <span className="text-slate-400">Current AI Spend</span>
                <span className="font-semibold text-slate-800">$1,250 / mo</span>
              </div>
              <div className="flex items-center justify-between text-sm border-b border-slate-50 pb-2">
                <span className="text-slate-400">Optimized AI Spend</span>
                <span className="font-semibold text-slate-800">$820 / mo</span>
              </div>
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Key Recommendations:</span>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    Consolidated scattered individual Claude Pro plans to Claude Team.
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    Downgraded Copilot Enterprise accounts to Copilot Business tiers.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Example 2 */}
          <div className="bg-white border border-slate-200/60 rounded-3xl p-8 hover:shadow-soft transition-all duration-300 space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-lg text-xs font-semibold">
                  Series-A Scaleup
                </span>
                <h3 className="font-display font-bold text-lg text-slate-800 mt-2">45-Person Engineering Team</h3>
              </div>
              <div className="text-right">
                <div className="text-2xl font-display font-extrabold text-indigo-600">44% Savings</div>
                <div className="text-xs text-slate-400 font-semibold">$20,400 / yr saved</div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-sm border-b border-slate-50 pb-2">
                <span className="text-slate-400">Current AI Spend</span>
                <span className="font-semibold text-slate-800">$3,800 / mo</span>
              </div>
              <div className="flex items-center justify-between text-sm border-b border-slate-50 pb-2">
                <span className="text-slate-400">Optimized AI Spend</span>
                <span className="font-semibold text-slate-800">$2,100 / mo</span>
              </div>
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Key Recommendations:</span>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    Removed duplicate Copilot licenses for active Cursor IDE users.
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    Migrated bulk Anthropic API calls to Gemini 1.5 Flash.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Highlight CFO Features Banner */}
      <section className="max-w-6xl mx-auto px-6">
        <div className="bg-indigo-600 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-xl shadow-indigo-600/10">
          {/* Glow circle overlay */}
          <div className="absolute -right-24 -bottom-24 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          <div className="max-w-2xl space-y-6 relative z-10">
            <h3 className="text-2xl md:text-3xl font-display font-extrabold leading-tight">
              Optimize Cash Without Losing Developer Productivity
            </h3>
            <p className="text-indigo-100 text-sm md:text-base leading-relaxed">
              We compile exact billing matrices. Check for seat limits, subscription consolidation benefits, and cheap tokens so your team can focus on shipping features instead of managing licenses.
            </p>
            <button
              onClick={() => navigate('/audit')}
              className="px-6 py-3.5 bg-white text-indigo-600 font-semibold rounded-xl text-sm transition-all duration-200 inline-flex items-center gap-2 hover:bg-indigo-50 shadow-md active:scale-95"
            >
              Run Free Spend Audit
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <section id="faq" className="max-w-4xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500">
            Everything you need to know about the privacy, data, and logic of our spend audit.
          </p>
        </div>

        <div className="space-y-6">
          {[
            {
              q: 'Do I need to connect our AWS, GCP, or billing accounts?',
              a: 'No. OptimAI is questionnaire-based. You do not need to share passwords, connect API keys, or grant DB access. We process calculations strictly from the answers you provide.',
            },
            {
              q: 'How does the spend recommendation logic work?',
              a: 'We maintain pricing models for top tools. We analyze variables (like seat minimums, feature overlaps between Cursor and Copilot, or high-volume API token costs) to run rules and identify specific areas to cut costs.',
            },
            {
              q: 'Are the public share URLs secure?',
              a: 'Yes. Public shareable audit dashboards filter out private data. Only team sizes, total calculation outcomes, charts, and recommendations are shown on public slugs. No email addresses or raw variables are visible.',
            },
            {
              q: 'What is the role of the AI Summary brief?',
              a: 'While savings calculations are computed deterministically (no hallucinations), we call Anthropic Claude or OpenAI GPT to summarize the recommendations into a concise brief suitable for sharing with engineering leaders.',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200/50 rounded-2xl p-6 hover:border-slate-300 transition-colors flex gap-4"
            >
              <HelpCircle className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
              <div className="space-y-2">
                <h4 className="font-display font-bold text-slate-900 text-base">{item.q}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
