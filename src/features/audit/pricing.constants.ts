export interface IToolPricing {
  id: string;
  name: string;
  plans: {
    [key: string]: {
      name: string;
      costPerSeatMonthly: number;
      minSeats?: number;
    };
  };
}

export const PRICING_DATA: Record<string, IToolPricing> = {
  cursor: {
    id: 'cursor',
    name: 'Cursor',
    plans: {
      pro: { name: 'Pro', costPerSeatMonthly: 20 },
      business: { name: 'Business', costPerSeatMonthly: 40 },
    },
  },
  copilot: {
    id: 'copilot',
    name: 'GitHub Copilot',
    plans: {
      individual: { name: 'Individual', costPerSeatMonthly: 10 },
      business: { name: 'Business', costPerSeatMonthly: 19 },
      enterprise: { name: 'Enterprise', costPerSeatMonthly: 39 },
    },
  },
  claude: {
    id: 'claude',
    name: 'Claude (Anthropic)',
    plans: {
      pro: { name: 'Pro', costPerSeatMonthly: 20 },
      team: { name: 'Team', costPerSeatMonthly: 25, minSeats: 5 },
    },
  },
  chatgpt: {
    id: 'chatgpt',
    name: 'ChatGPT (OpenAI)',
    plans: {
      plus: { name: 'Plus', costPerSeatMonthly: 20 },
      team: { name: 'Team', costPerSeatMonthly: 25, minSeats: 2 },
      enterprise: { name: 'Enterprise', costPerSeatMonthly: 60 },
    },
  },
  gemini: {
    id: 'gemini',
    name: 'Gemini (Google)',
    plans: {
      advanced: { name: 'Advanced', costPerSeatMonthly: 20 },
      business: { name: 'Business', costPerSeatMonthly: 20 },
    },
  },
  windsurf: {
    id: 'windsurf',
    name: 'Windsurf',
    plans: {
      pro: { name: 'Pro', costPerSeatMonthly: 15 },
      team: { name: 'Team', costPerSeatMonthly: 30 },
    },
  },
  openai_api: {
    id: 'openai_api',
    name: 'OpenAI API',
    plans: {
      pay_as_you_go: { name: 'Pay As You Go', costPerSeatMonthly: 1 },
    },
  },
  anthropic_api: {
    id: 'anthropic_api',
    name: 'Anthropic API',
    plans: {
      pay_as_you_go: { name: 'Pay As You Go', costPerSeatMonthly: 1 },
    },
  },
};
