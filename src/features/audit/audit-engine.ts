import { PRICING_DATA } from './pricing.constants';

export interface IToolInput {
  toolName: string;
  plan: string;
  monthlySpend: number;
  seats: number;
}

export interface IVendorComparison {
  toolName: string;
  currentPlan: string;
  currentCost: number;
  recommendedPlan: string;
  recommendedCost: number;
  recommendedVendor?: string;
  savings: number;
  reason: string;
}

export interface IClientAuditResult {
  currentTotalSpend: number;
  recommendedTotalSpend: number;
  monthlySavings: number;
  annualSavings: number;
  savingsPercentage: number;
  recommendations: string[];
  vendorComparisons: IVendorComparison[];
}

export function runClientAudit(
  _teamSize: number,
  primaryUseCase: string,
  tools: IToolInput[]
): IClientAuditResult {
  const recommendations: string[] = [];
  const vendorComparisons: IVendorComparison[] = [];

  const toolsMap = new Map<string, IToolInput>();
  tools.forEach((t) => toolsMap.set(t.toolName.toLowerCase(), t));

  const cursor = toolsMap.get('cursor');
  const copilot = toolsMap.get('copilot');
  const claude = toolsMap.get('claude');
  const chatgpt = toolsMap.get('chatgpt');
  const openaiApi = toolsMap.get('openai api') || toolsMap.get('openai_api');
  const anthropicApi = toolsMap.get('anthropic api') || toolsMap.get('anthropic_api');

  // Rule 1: Redundancy check - Cursor + Copilot
  if (cursor && copilot) {
    const copilotCost = copilot.monthlySpend;
    recommendations.push(
      `Consolidate editor assistance: Cursor provides robust inline autocompletion and chat natively. You can deprecate GitHub Copilot (${copilot.seats} seats) and save $${copilotCost.toFixed(0)}/mo.`
    );
    vendorComparisons.push({
      toolName: 'GitHub Copilot',
      currentPlan: copilot.plan,
      currentCost: copilotCost,
      recommendedPlan: 'None (Deprecated)',
      recommendedCost: 0,
      recommendedVendor: 'Cursor',
      savings: copilotCost,
      reason: 'Redundant coding assistant. Cursor includes high-quality autocomplete natively.',
    });
  }

  // Rule 2: Cursor Business Downgrade
  if (cursor && cursor.plan.toLowerCase() === 'business' && cursor.seats < 5) {
    const currentCost = cursor.monthlySpend;
    const recommendedCostPerSeat = PRICING_DATA.cursor.plans.pro.costPerSeatMonthly;
    const recommendedCost = recommendedCostPerSeat * cursor.seats;
    const savings = currentCost - recommendedCost;

    if (savings > 0) {
      recommendations.push(
        `Downgrade Cursor from Business to Pro: For teams under 5 members, the Pro plan ($20/mo) offers identical core AI coding tools as Business ($40/mo), saving $${savings.toFixed(0)}/mo.`
      );
      vendorComparisons.push({
        toolName: 'Cursor',
        currentPlan: 'Business',
        currentCost,
        recommendedPlan: 'Pro',
        recommendedCost,
        savings,
        reason: 'Under 5 seats. Core AI performance is identical to Business but half the price.',
      });
    }
  }

  // Rule 3: Copilot Enterprise Downgrade
  if (copilot && copilot.plan.toLowerCase() === 'enterprise') {
    const currentCost = copilot.monthlySpend;
    const recommendedCostPerSeat = PRICING_DATA.copilot.plans.business.costPerSeatMonthly; // Business is $19
    const recommendedCost = recommendedCostPerSeat * copilot.seats;
    const savings = currentCost - recommendedCost;

    if (savings > 0 && !toolsMap.has('cursor')) {
      recommendations.push(
        `Downgrade GitHub Copilot from Enterprise to Business: Unless utilizing custom index repositories or advanced security compliance features, Copilot Business ($19/mo) captures the exact same autocomplete performance, saving $${savings.toFixed(0)}/mo.`
      );
      vendorComparisons.push({
        toolName: 'GitHub Copilot',
        currentPlan: 'Enterprise',
        currentCost,
        recommendedPlan: 'Business',
        recommendedCost,
        savings,
        reason: 'Avoid enterprise markup unless using custom model fine-tuning or SAML SSO.',
      });
    }
  }

  // Rule 4: Claude Team Plan optimization (minimum 5 seats)
  if (claude) {
    const currentCost = claude.monthlySpend;
    if (claude.plan.toLowerCase() === 'team' && claude.seats < 5) {
      const recommendedCost = 20 * claude.seats;
      const savings = currentCost - recommendedCost;
      if (savings > 0) {
        recommendations.push(
          `Downgrade Claude Team to Pro: Anthropic enforces a 5-seat minimum ($125/mo) on Team plans. For your ${claude.seats} seats, switching to individual Pro plans ($20/seat) saves $${savings.toFixed(0)}/mo.`
        );
        vendorComparisons.push({
          toolName: 'Claude (Anthropic)',
          currentPlan: 'Team (billed min 5 seats)',
          currentCost,
          recommendedPlan: 'Pro (Individual)',
          recommendedCost,
          savings,
          reason: 'Under the 5-seat threshold required for Claude Team plans.',
        });
      }
    } else if (claude.plan.toLowerCase() === 'pro' && claude.seats >= 5) {
      recommendations.push(
        `Upgrade Claude Pro to Team: Since you have ${claude.seats} active Pro accounts, migrating to a Claude Team account ($25/seat) unlocks administrative billing controls, projects, and shared context windows for a marginal cost adjustment.`
      );
    }
  }

  // Rule 5: ChatGPT Enterprise to ChatGPT Team
  if (chatgpt && chatgpt.plan.toLowerCase() === 'enterprise' && chatgpt.seats < 150) {
    const currentCost = chatgpt.monthlySpend;
    const recommendedCostPerSeat = PRICING_DATA.chatgpt.plans.team.costPerSeatMonthly; // Team is $25/mo
    const recommendedCost = recommendedCostPerSeat * chatgpt.seats;
    const savings = currentCost - recommendedCost;

    if (savings > 0) {
      recommendations.push(
        `Migrate ChatGPT Enterprise to Team: Enterprise tier contracts are estimated at $60/seat with high volume minimums. Downgrading to ChatGPT Team ($25/mo) retains shared workspaces and admin features while saving $${savings.toFixed(0)}/mo.`
      );
      vendorComparisons.push({
        toolName: 'ChatGPT (OpenAI)',
        currentPlan: 'Enterprise',
        currentCost,
        recommendedPlan: 'Team',
        recommendedCost,
        savings,
        reason: 'Avoid contract overhead. ChatGPT Team provides shared GPTs and administrative workspace settings.',
      });
    }
  }

  // Rule 6: Redundant Chat Subscriptions (ChatGPT Plus + Claude Pro)
  if (chatgpt && claude && chatgpt.plan.toLowerCase() === 'plus' && claude.plan.toLowerCase() === 'pro') {
    const overlapSeats = Math.min(chatgpt.seats, claude.seats);
    const savings = overlapSeats * 20;
    if (savings > 0) {
      const bestFit = primaryUseCase.toLowerCase() === 'coding' || primaryUseCase.toLowerCase() === 'writing' ? 'Claude Pro' : 'ChatGPT Plus';
      const deprecated = bestFit === 'Claude Pro' ? 'ChatGPT Plus' : 'Claude Pro';
      recommendations.push(
        `Consolidate Chat Accounts: Your team has active subscriptions for both Claude Pro and ChatGPT Plus. Consolidating to ${bestFit} (based on your primary use-case: ${primaryUseCase}) for overlapping seats saves $${savings.toFixed(0)}/mo.`
      );
      vendorComparisons.push({
        toolName: deprecated,
        currentPlan: 'Plus/Pro',
        currentCost: overlapSeats * 20,
        recommendedPlan: 'None (Consolidated)',
        recommendedCost: 0,
        recommendedVendor: bestFit,
        savings,
        reason: `Redundant subscription overlap. Consolidate to ${bestFit} based on team's primary use case of ${primaryUseCase}.`,
      });
    }
  }

  // Rule 7: API Cost Optimization - OpenAI API
  if (openaiApi && openaiApi.monthlySpend > 150) {
    const currentCost = openaiApi.monthlySpend;
    const savings = currentCost * 0.4;
    const recommendedCost = currentCost - savings;

    recommendations.push(
      `Optimize OpenAI API: Switch non-reasoning background workloads (e.g., embeddings, classification, simple extractions) to GPT-4o-mini and implement response/prompt caching, yielding an estimated $${savings.toFixed(0)}/mo (40% savings) in token costs.`
    );
    vendorComparisons.push({
      toolName: 'OpenAI API',
      currentPlan: 'Pay As You Go (Default)',
      currentCost,
      recommendedPlan: 'Pay As You Go (Optimized)',
      recommendedCost,
      savings,
      reason: 'Route simple classification, embedding and parsing queries to GPT-4o-mini and utilize prompt caching.',
    });
  }

  // Rule 8: API Cost Optimization - Anthropic API
  if (anthropicApi && anthropicApi.monthlySpend > 200) {
    const currentCost = anthropicApi.monthlySpend;
    if (['writing', 'research', 'data analysis'].includes(primaryUseCase.toLowerCase())) {
      const savings = currentCost * 0.6;
      const recommendedCost = currentCost - savings;

      recommendations.push(
        `Migrate High-Volume API Workloads to Gemini: For heavy ${primaryUseCase} API workloads, migrating to Google's Gemini 1.5 Flash yields up to 60%+ savings on token costs while offering a 1M token context window, saving $${savings.toFixed(0)}/mo.`
      );
      vendorComparisons.push({
        toolName: 'Anthropic API',
        currentPlan: 'Pay As You Go',
        currentCost,
        recommendedPlan: 'Gemini 1.5 Flash API',
        recommendedCost,
        recommendedVendor: 'Google Gemini API',
        savings,
        reason: `Migrate token-heavy background workloads to Gemini 1.5 Flash. Ideal for ${primaryUseCase} at 1/10th the cost.`,
      });
    } else {
      const savings = currentCost * 0.25;
      const recommendedCost = currentCost - savings;

      recommendations.push(
        `Enable Anthropic Prompt Caching: Unlocking prompt caching for Claude 3.5 Sonnet API endpoints provides up to a 50% reduction in input token fees, capturing an estimated $${savings.toFixed(0)}/mo (25% overall reduction).`
      );
      vendorComparisons.push({
        toolName: 'Anthropic API',
        currentPlan: 'Pay As You Go (No cache)',
        currentCost,
        recommendedPlan: 'Pay As You Go (Cached)',
        recommendedCost,
        savings,
        reason: 'Leverage Claude prompt caching for multi-turn conversations and large background context buffers.',
      });
    }
  }

  // Rule 9: Alternative coding assistant - Cursor to Windsurf
  if (cursor && !copilot && cursor.plan.toLowerCase() === 'pro') {
    const currentCost = cursor.monthlySpend;
    const recommendedCost = 15 * cursor.seats;
    const savings = currentCost - recommendedCost;

    if (savings > 0) {
      recommendations.push(
        `Consider Windsurf Pro Alternative: Windsurf Pro ($15/mo) offers competitive agentic coding capabilities and autocomplete compared to Cursor Pro ($20/mo), offering a 25% cost reduction ($${savings.toFixed(0)}/mo savings).`
      );
    }
  }

  const currentTotalSpend = tools.reduce((sum, tool) => sum + tool.monthlySpend, 0);
  const totalSavings = vendorComparisons.reduce((sum, c) => sum + c.savings, 0);
  const recommendedTotalSpend = Math.max(0, currentTotalSpend - totalSavings);
  const monthlySavings = totalSavings;
  const annualSavings = monthlySavings * 12;
  const savingsPercentage =
    currentTotalSpend > 0 ? Math.round((monthlySavings / currentTotalSpend) * 100) : 0;

  return {
    currentTotalSpend,
    recommendedTotalSpend,
    monthlySavings,
    annualSavings,
    savingsPercentage,
    recommendations,
    vendorComparisons,
  };
}
