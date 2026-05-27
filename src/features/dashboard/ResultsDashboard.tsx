import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useGetAuditQuery, useSubmitLeadMutation } from '../../hooks/useAuditQueries';
import {
  ArrowRight,
  Share2,
  CheckCircle,
  Sparkles,
  Mail,
  Building,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';

export const ResultsDashboard: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: audit, isLoading, error } = useGetAuditQuery(slug);
  const submitLeadMutation = useSubmitLeadMutation();

  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [websiteHoneypot, setWebsiteHoneypot] = useState(''); // Honeypot
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center space-y-4">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <h3 className="font-display font-bold text-slate-800 text-lg">Generating Spend Optimization Dashboard...</h3>
        <p className="text-sm text-slate-400">Loading deterministic rule comparisons and AI brief...</p>
      </div>
    );
  }

  if (error || !audit) {
    return (
      <div className="max-w-md mx-auto px-6 py-20 text-center space-y-6 bg-white border border-slate-200/60 rounded-3xl shadow-soft">
        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
        <h3 className="font-display font-bold text-slate-800 text-lg">Audit Report Not Found</h3>
        <p className="text-sm text-slate-400">The audit report code you are searching for is invalid or has expired.</p>
        <Link to="/audit" className="btn-primary">
          <RotateCcw className="w-4 h-4" /> Start New Audit
        </Link>
      </div>
    );
  }

  const handleCopyLink = () => {
    const shareUrl = `${window.location.origin}/share/${audit.slug}`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    try {
      await submitLeadMutation.mutateAsync({
        email,
        companyName,
        auditId: audit._id,
        website: websiteHoneypot,
      });
      setLeadSubmitted(true);
      setEmail('');
      setCompanyName('');
    } catch (err) {
      alert('Failed to submit email. Please try again.');
    }
  };

  const hasSavings = audit.monthlySavings > 0;

  return (
    <div className="max-w-6xl mx-auto px-6 space-y-10">
      {/* 1. Header Area with Action buttons */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
        <div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest block">Audit Dashboard</span>
          <h2 className="text-3xl font-display font-extrabold text-slate-900 mt-1">
            Spend Optimization Results
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <button
            onClick={handleCopyLink}
            className="flex-1 md:flex-none btn-secondary flex items-center justify-center gap-2 text-xs py-2.5"
          >
            {copied ? (
              <>
                <CheckCircle className="w-4 h-4 text-emerald-500" /> Copied link!
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 text-slate-500" /> Share Audit Link
              </>
            )}
          </button>
          <Link to="/audit" className="flex-1 md:flex-none btn-primary py-2.5 text-xs">
            Start New Audit
          </Link>
        </div>
      </div>

      {/* 2. Main High-Level Savings Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Monthly Savings Card */}
        <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-soft space-y-4">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Monthly Recurring Savings</div>
          <div className="text-4xl font-display font-extrabold text-indigo-600">
            ${audit.monthlySavings.toLocaleString()}
          </div>
          <div className="text-xs text-slate-400">
            Cut your current spend from <span className="font-semibold text-slate-700">${audit.currentTotalSpend}/mo</span>
          </div>
        </div>

        {/* Annual Savings Card */}
        <div className="bg-indigo-600 text-white rounded-3xl p-6 shadow-lg shadow-indigo-600/10 space-y-4 relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
          <div className="text-xs font-semibold text-indigo-100 uppercase tracking-wider relative z-10">Annualized Reductions</div>
          <div className="text-4xl font-display font-extrabold relative z-10">
            ${audit.annualSavings.toLocaleString()}
          </div>
          <div className="text-xs text-indigo-200 relative z-10">
            Reinvested capital available for engineering runway
          </div>
        </div>

        {/* Savings Percentage Card */}
        <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-soft space-y-4">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Savings Percentage</div>
          <div className="text-4xl font-display font-extrabold text-emerald-600">
            {audit.savingsPercentage}%
          </div>
          <div className="text-xs text-slate-400">
            Based on a team configuration of <span className="font-semibold text-slate-700">{audit.teamSize} seats</span>
          </div>
        </div>
      </div>

      {/* 3. AI Generated optimization brief */}
      {audit.aiSummary && (
        <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-soft space-y-3">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <h4 className="font-display font-bold text-slate-800 text-sm uppercase tracking-wider">AI Executive Brief</h4>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed italic">{audit.aiSummary}</p>
        </div>
      )}

      {/* 4. Optimized State vs Savings State Display */}
      {!hasSavings ? (
        /* OPTIMIZED STATE */
        <div className="bg-white border border-slate-200/60 rounded-3xl p-10 text-center space-y-4 max-w-xl mx-auto shadow-soft">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
          <h3 className="font-display font-extrabold text-slate-800 text-xl">Your AI Stack is Fully Optimized!</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Excellent engineering management. Our engine analyzed your subscriptions and found no over-allocated seats, redundant applications, or tier misalignments. Periodically run another audit when team sizes expand.
          </p>
        </div>
      ) : (
        /* SAVINGS DETECTED STATE */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Detailed Lists & Grids (Left Column) */}
          <div className="lg:col-span-8 space-y-8">
            {/* SVG Comparison Graph */}
            <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-soft space-y-6">
              <h3 className="font-display font-bold text-slate-800 text-base">Cost Reduction Comparison</h3>
              <div className="flex items-end justify-center gap-12 h-44 pt-6 select-none">
                {/* Current Spend Bar */}
                <div className="flex flex-col items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">${audit.currentTotalSpend}</span>
                  <div className="w-16 bg-slate-200 rounded-t-xl transition-all duration-500" style={{ height: '100px' }} />
                  <span className="text-xs font-medium text-slate-400">Current</span>
                </div>
                {/* Recommended Spend Bar */}
                <div className="flex flex-col items-center gap-2">
                  <span className="text-xs font-semibold text-emerald-600">${audit.recommendedTotalSpend}</span>
                  <div
                    className="w-16 bg-indigo-600 rounded-t-xl transition-all duration-500"
                    style={{
                      height: `${Math.max(
                        15,
                        Math.round((audit.recommendedTotalSpend / audit.currentTotalSpend) * 100)
                      )}px`,
                    }}
                  />
                  <span className="text-xs font-medium text-indigo-500">Optimized</span>
                </div>
              </div>
            </div>

            {/* Detailed Recommendations list */}
            <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-soft space-y-4">
              <h3 className="font-display font-bold text-slate-800 text-base">Key Optimization Actions</h3>
              <div className="space-y-4">
                {audit.recommendations.map((rec, i) => (
                  <div key={i} className="flex items-start gap-3.5 border-b border-slate-50 pb-4 last:border-0 last:pb-0">
                    <div className="w-6 h-6 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0 mt-0.5 font-bold text-xs">
                      {i + 1}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{rec}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Vendor comparisons detail list */}
            <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-soft space-y-6">
              <h3 className="font-display font-bold text-slate-800 text-base">Detailed Vendor Comparisons</h3>
              <div className="grid grid-cols-1 gap-4">
                {audit.vendorComparisons.map((c, i) => (
                  <div
                    key={i}
                    className="border border-slate-100 rounded-2xl p-5 hover:border-slate-200/80 transition-all space-y-4"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-display font-bold text-slate-800 text-base">{c.toolName}</h4>
                        <span className="text-xs text-slate-400">Action: Plan restructuring</span>
                      </div>
                      <div className="text-right">
                        <span className="px-2 py-0.5 bg-emerald-50 text-emerald-800 font-semibold rounded text-xs">
                          Save ${c.savings}/mo
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div className="bg-slate-50 p-3 rounded-xl">
                        <span className="text-slate-400 block mb-1">Current Tier</span>
                        <span className="font-bold text-slate-700">{c.currentPlan}</span>
                      </div>
                      <div className="bg-indigo-50/30 p-3 rounded-xl">
                        <span className="text-indigo-400 block mb-1">Recommended Tier</span>
                        <span className="font-bold text-indigo-700">{c.recommendedPlan}</span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{c.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side Lead-capture and Consultation block (Right Column) */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Lead capture card */}
            <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-soft space-y-6">
              {leadSubmitted ? (
                <div className="text-center py-6 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                  <h4 className="font-display font-bold text-slate-800">Dispatch Queued!</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Check your mailbox. We have dispatched the PDF analysis brief and custom negotiation templates.
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-md text-[10px] font-semibold uppercase">
                      Email Brief
                    </span>
                    <h3 className="font-display font-bold text-slate-800 text-base">Export Spend Report</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Enter email details to receive a full PDF export, summary graphs, and tool discount guidelines.
                    </p>
                  </div>

                  <form onSubmit={handleLeadSubmit} className="space-y-4">
                    {/* Honeypot field (hidden) */}
                    <input
                      type="text"
                      name="website"
                      value={websiteHoneypot}
                      onChange={(e) => setWebsiteHoneypot(e.target.value)}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="space-y-3">
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Your email address"
                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 text-xs text-slate-700"
                        />
                      </div>

                      <div className="relative">
                        <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Company name (optional)"
                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 text-xs text-slate-700"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitLeadMutation.isPending}
                      className="w-full btn-primary py-3 text-xs"
                    >
                      {submitLeadMutation.isPending ? 'Sending...' : 'Send Optimization Report'}
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* Consultation partner CTA */}
            <div className="bg-indigo-900 text-white rounded-3xl p-6 space-y-4 relative overflow-hidden shadow-lg shadow-indigo-950/10">
              <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-white/5 rounded-full blur-xl pointer-events-none" />
              <div className="space-y-1 relative z-10">
                <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest">Enterprise Upgrade</span>
                <h4 className="font-display font-bold text-base leading-tight">Credex Contract Advisory</h4>
              </div>
              <p className="text-xs text-indigo-200 leading-relaxed relative z-10">
                Save an average of 25% on custom Enterprise contracts for OpenAI, Claude, or AWS. We partner with Credex to renegotiate subscriptions on your behalf.
              </p>
              <button
                onClick={() => alert('Redirecting to Credex optimization advisor dashboard...')}
                className="w-full bg-white text-indigo-900 hover:bg-slate-50 font-semibold py-2.5 rounded-xl text-xs relative z-10 transition-all duration-200 flex items-center justify-center gap-1"
              >
                Book Free CFO Call
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
