import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuditStore } from '../../store/auditStore';
import { useCreateAuditMutation } from '../../hooks/useAuditQueries';
import { runClientAudit } from './audit-engine';
import { PRICING_DATA } from './pricing.constants';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Users,
  Settings,
  Check,
  TrendingDown,
} from 'lucide-react';

const formSchema = z.object({
  teamSize: z.coerce.number().int().min(1, 'Team size must be at least 1'),
  primaryUseCase: z.enum(['Coding', 'Writing', 'Research', 'Data analysis', 'Mixed']),
  tools: z.array(
    z.object({
      toolName: z.string(),
      enabled: z.boolean(),
      plan: z.string(),
      monthlySpend: z.coerce.number().nonnegative('Spend cannot be negative'),
      seats: z.coerce.number().int().min(0, 'Seats cannot be negative'),
    })
  ),
});

type FormValues = z.infer<typeof formSchema>;

export const SpendAuditForm: React.FC = () => {
  const navigate = useNavigate();
  const store = useAuditStore();
  const createAuditMutation = useCreateAuditMutation();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      teamSize: store.teamSize,
      primaryUseCase: store.primaryUseCase,
      tools: store.tools,
    },
  });

  const watchAllFields = watch();

  // Sync back to Zustand for form persistence on key changes
  React.useEffect(() => {
    store.setTeamSize(watchAllFields.teamSize || 5);
    if (watchAllFields.primaryUseCase) {
      store.setPrimaryUseCase(watchAllFields.primaryUseCase);
    }
    if (watchAllFields.tools) {
      // Sync tool details to Zustand
      watchAllFields.tools.forEach((t) => {
        store.updateToolDetails(t.toolName, {
          plan: t.plan,
          monthlySpend: t.monthlySpend,
          seats: t.seats,
        });
        store.toggleTool(t.toolName, t.enabled);
      });
    }
  }, [watchAllFields.teamSize, watchAllFields.primaryUseCase, watchAllFields.tools]);

  // Compute live savings instantly using our client audit engine
  const activeToolsForAnalysis = (watchAllFields.tools || [])
    .filter((t) => t.enabled)
    .map((t) => ({
      toolName: t.toolName,
      plan: t.plan,
      monthlySpend: t.monthlySpend,
      seats: t.seats,
    }));

  const liveResult = runClientAudit(
    watchAllFields.teamSize || 5,
    watchAllFields.primaryUseCase || 'Coding',
    activeToolsForAnalysis
  );

  const handleNextStep = () => {
    store.setStep(2);
  };

  const handlePrevStep = () => {
    store.setStep(1);
  };

  const onSubmit = async (values: FormValues) => {
    const payloadTools = values.tools
      .filter((t) => t.enabled)
      .map((t) => ({
        toolName: t.toolName,
        plan: t.plan,
        monthlySpend: t.monthlySpend,
        seats: t.seats,
      }));

    if (payloadTools.length === 0) {
      alert('Please enable and input details for at least one AI tool.');
      return;
    }

    try {
      const data = await createAuditMutation.mutateAsync({
        teamSize: values.teamSize,
        primaryUseCase: values.primaryUseCase,
        tools: payloadTools,
      });
      // Clear client form state upon successful submission
      store.resetForm();
      // Redirect to results dashboard
      navigate(`/dashboard/${data.slug}`);
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || 'Submission failed. Please check rate limits.');
    }
  };

  // Helper to sync standard price defaults when plan/seats change
  const handlePlanOrSeatChange = (index: number, toolName: string, plan: string, seats: number) => {
    const key = toolName.toLowerCase().replace(/\s+/g, '_');
    const pricing = PRICING_DATA[key];
    if (pricing && pricing.plans[plan.toLowerCase()]) {
      const costPerSeat = pricing.plans[plan.toLowerCase()].costPerSeatMonthly;
      setValue(`tools.${index}.monthlySpend`, costPerSeat * seats);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Form Left Content (Step Steps) */}
      <div className="lg:col-span-8 bg-white border border-slate-200/60 rounded-3xl p-6 md:p-8 shadow-soft">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Form Header Progress Indicator */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-5">
            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest block">AI Spend Audit</span>
              <h2 className="text-2xl font-display font-extrabold text-slate-800">
                {store.currentStep === 1 ? 'Team Information' : 'Configure Your AI Tooling'}
              </h2>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-100 rounded-lg p-1">
              <span
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                  store.currentStep === 1 ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'
                }`}
              >
                1. Team
              </span>
              <span
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                  store.currentStep === 2 ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'
                }`}
              >
                2. Tools
              </span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {store.currentStep === 1 ? (
              /* STEP 1: TEAM INFO */
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Team Size */}
                  <div>
                    <label className="label-premium flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-slate-500" /> Team Size (Members)
                    </label>
                    <input
                      type="number"
                      {...register('teamSize')}
                      className="input-premium"
                      placeholder="e.g. 10"
                    />
                    {errors.teamSize && (
                      <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.teamSize.message}</p>
                    )}
                  </div>

                  {/* Primary Use Case */}
                  <div>
                    <label className="label-premium flex items-center gap-1.5">
                      <Settings className="w-3.5 h-3.5 text-slate-500" /> Primary Use Case
                    </label>
                    <select {...register('primaryUseCase')} className="input-premium">
                      <option value="Coding">Coding / Engineering</option>
                      <option value="Writing">Writing & Copywriting</option>
                      <option value="Research">Research & Search</option>
                      <option value="Data analysis">Data Analysis & Math</option>
                      <option value="Mixed">Mixed / General Workloads</option>
                    </select>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="btn-primary flex items-center gap-1.5"
                  >
                    Configure Tools
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ) : (
              /* STEP 2: TOOLS CONFIG */
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-8"
              >
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-slate-900 text-lg">Active Subscriptions</h3>
                  <p className="text-xs text-slate-400">Toggle the tools your team currently uses to audit configurations.</p>
                </div>

                {/* Grid list of tools */}
                <div className="space-y-4">
                  {(watchAllFields.tools || []).map((tool, idx) => {
                    const cleanKey = tool.toolName.toLowerCase().replace(/\s+/g, '_');
                    const configData = PRICING_DATA[cleanKey];

                    return (
                      <div
                        key={tool.toolName}
                        className={`border rounded-2xl p-5 transition-all duration-200 ${
                          tool.enabled
                            ? 'bg-slate-50/50 border-slate-200 shadow-sm'
                            : 'bg-white border-slate-200/60 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <label className="flex items-center gap-3 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              {...register(`tools.${idx}.enabled`)}
                              className="w-4.5 h-4.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 focus:ring-offset-0 focus:ring-2"
                              onChange={(e) => {
                                setValue(`tools.${idx}.enabled`, e.target.checked);
                                if (e.target.checked) {
                                  // Populate with team defaults
                                  const seats = watchAllFields.teamSize || 5;
                                  setValue(`tools.${idx}.seats`, seats);
                                  handlePlanOrSeatChange(idx, tool.toolName, tool.plan, seats);
                                } else {
                                  setValue(`tools.${idx}.seats`, 0);
                                  setValue(`tools.${idx}.monthlySpend`, 0);
                                }
                              }}
                            />
                            <span className="font-display font-bold text-slate-800">{tool.toolName}</span>
                          </label>
                          {tool.enabled && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-md">
                              <Check className="w-3.5 h-3.5" /> Enabled
                            </span>
                          )}
                        </div>

                        {/* Tool Detail Inputs (Expand if enabled) */}
                        {tool.enabled && configData && (
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 mt-4 border-t border-slate-200/50 animate-fade-in">
                            {/* Plan selection */}
                            <div>
                              <label className="text-xs font-semibold text-slate-500 block mb-1">Subscription Tier</label>
                              <select
                                {...register(`tools.${idx}.plan`)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:outline-indigo-500"
                                onChange={(e) => {
                                  setValue(`tools.${idx}.plan`, e.target.value);
                                  handlePlanOrSeatChange(
                                    idx,
                                    tool.toolName,
                                    e.target.value,
                                    watch(`tools.${idx}.seats`)
                                  );
                                }}
                              >
                                {Object.values(configData.plans).map((plan) => (
                                  <option key={plan.name} value={plan.name}>
                                    {plan.name} (${plan.costPerSeatMonthly}/seat)
                                  </option>
                                ))}
                              </select>
                            </div>

                            {/* Seat allocation */}
                            <div>
                              <label className="text-xs font-semibold text-slate-500 block mb-1">Seats Active</label>
                              <input
                                type="number"
                                {...register(`tools.${idx}.seats`)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:outline-indigo-500"
                                onChange={(e) => {
                                  const seats = parseInt(e.target.value, 10) || 0;
                                  setValue(`tools.${idx}.seats`, seats);
                                  handlePlanOrSeatChange(
                                    idx,
                                    tool.toolName,
                                    watch(`tools.${idx}.plan`),
                                    seats
                                  );
                                }}
                              />
                            </div>

                            {/* Monthly Spend */}
                            <div>
                              <label className="text-xs font-semibold text-slate-500 block mb-1">Monthly Spend ($)</label>
                              <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                                <input
                                  type="number"
                                  {...register(`tools.${idx}.monthlySpend`)}
                                  className="w-full pl-7 pr-3 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:outline-indigo-500"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="btn-secondary flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={createAuditMutation.isPending}
                    className="btn-primary flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {createAuditMutation.isPending ? 'Analyzing Spend...' : 'Analyze Spend'}
                    <Sparkles className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>

      {/* Right Column: Live Savings Preview (Sticking Sidebar) */}
      <div className="lg:col-span-4 bg-white border border-slate-200/60 rounded-3xl p-6 shadow-soft lg:sticky lg:top-24 space-y-6">
        <div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded-md text-[10px] font-semibold uppercase">
            Live Preview
          </span>
          <h3 className="font-display font-bold text-slate-800 text-lg mt-1">Real-Time Estimations</h3>
        </div>

        <div className="space-y-4">
          {/* Cost Metrics */}
          <div className="bg-slate-50 rounded-2xl p-4.5 space-y-3.5">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400">Current Spend</span>
              <span className="font-bold text-slate-800">${liveResult.currentTotalSpend.toFixed(0)}/mo</span>
            </div>
            <div className="flex justify-between items-center text-sm border-t border-slate-200/50 pt-3">
              <span className="text-slate-400">Optimized Spend</span>
              <span className="font-bold text-emerald-600">${liveResult.recommendedTotalSpend.toFixed(0)}/mo</span>
            </div>
          </div>

          {/* Savings Highlight */}
          <div className="border border-indigo-100 bg-indigo-50/20 rounded-2xl p-5 text-center space-y-2">
            <TrendingDown className="w-7 h-7 text-indigo-600 mx-auto" />
            <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Potential Savings</div>
            <div className="text-3xl font-display font-extrabold text-indigo-600">
              ${(liveResult.monthlySavings * 12).toLocaleString()}/yr
            </div>
            <span className="text-xs px-2 py-0.5 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-md font-bold">
              {liveResult.savingsPercentage}% Off
            </span>
          </div>

          {/* Quick Recommendations Sneak-peak */}
          {liveResult.recommendations.length > 0 && (
            <div className="space-y-2.5">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Savings Triggers:</span>
              <ul className="space-y-2 text-xs text-slate-500">
                {liveResult.recommendations.slice(0, 2).map((rec, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0 mt-1.5" />
                    <span>{rec}</span>
                  </li>
                ))}
                {liveResult.recommendations.length > 2 && (
                  <li className="text-indigo-600 font-medium pl-3">
                    + {liveResult.recommendations.length - 2} more recommendations
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
