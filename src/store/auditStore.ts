import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface IToolSelection {
  toolName: string;
  enabled: boolean;
  plan: string;
  monthlySpend: number;
  seats: number;
}

export interface IAuditFormState {
  teamSize: number;
  primaryUseCase: 'Coding' | 'Writing' | 'Research' | 'Data analysis' | 'Mixed';
  tools: IToolSelection[];
  currentStep: number;
  setTeamSize: (size: number) => void;
  setPrimaryUseCase: (useCase: 'Coding' | 'Writing' | 'Research' | 'Data analysis' | 'Mixed') => void;
  toggleTool: (toolName: string, enabled: boolean) => void;
  updateToolDetails: (toolName: string, updates: Partial<Pick<IToolSelection, 'plan' | 'monthlySpend' | 'seats'>>) => void;
  setStep: (step: number) => void;
  resetForm: () => void;
}

const DEFAULT_TOOLS: IToolSelection[] = [
  { toolName: 'Cursor', enabled: false, plan: 'Pro', monthlySpend: 0, seats: 0 },
  { toolName: 'GitHub Copilot', enabled: false, plan: 'Business', monthlySpend: 0, seats: 0 },
  { toolName: 'Claude', enabled: false, plan: 'Pro', monthlySpend: 0, seats: 0 },
  { toolName: 'ChatGPT', enabled: false, plan: 'Plus', monthlySpend: 0, seats: 0 },
  { toolName: 'Anthropic API', enabled: false, plan: 'Pay As You Go', monthlySpend: 0, seats: 0 },
  { toolName: 'OpenAI API', enabled: false, plan: 'Pay As You Go', monthlySpend: 0, seats: 0 },
  { toolName: 'Gemini', enabled: false, plan: 'Advanced', monthlySpend: 0, seats: 0 },
  { toolName: 'Windsurf', enabled: false, plan: 'Pro', monthlySpend: 0, seats: 0 },
];

export const useAuditStore = create<IAuditFormState>()(
  persist(
    (set) => ({
      teamSize: 5,
      primaryUseCase: 'Coding',
      tools: DEFAULT_TOOLS,
      currentStep: 1,
      setTeamSize: (size) => set({ teamSize: size }),
      setPrimaryUseCase: (useCase) => set({ primaryUseCase: useCase }),
      toggleTool: (toolName, enabled) =>
        set((state) => ({
          tools: state.tools.map((t) =>
            t.toolName.toLowerCase() === toolName.toLowerCase() ? { ...t, enabled } : t
          ),
        })),
      updateToolDetails: (toolName, updates) =>
        set((state) => ({
          tools: state.tools.map((t) =>
            t.toolName.toLowerCase() === toolName.toLowerCase() ? { ...t, ...updates } : t
          ),
        })),
      setStep: (step) => set({ currentStep: step }),
      resetForm: () =>
        set({
          teamSize: 5,
          primaryUseCase: 'Coding',
          tools: DEFAULT_TOOLS.map((t) => ({ ...t, enabled: false, seats: 0, monthlySpend: 0 })),
          currentStep: 1,
        }),
    }),
    {
      name: 'optimai-audit-form-storage', // key in local storage
      partialize: (state) => ({
        teamSize: state.teamSize,
        primaryUseCase: state.primaryUseCase,
        tools: state.tools,
        currentStep: state.currentStep,
      }),
    }
  )
);
