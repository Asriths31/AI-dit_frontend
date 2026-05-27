import axios from 'axios';

// Create AXIOS instance configuration
export const api = axios.create({
  baseURL: (import.meta.env.VITE_API_URL as string) || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface IToolSelectionInput {
  toolName: string;
  plan: string;
  monthlySpend: number;
  seats: number;
}

export interface IAuditRequest {
  teamSize: number;
  primaryUseCase: string;
  tools: IToolSelectionInput[];
}

export interface ILeadRequest {
  email: string;
  companyName?: string;
  auditId?: string;
  website?: string; // Honeypot
}

export interface IAuditResponse {
  _id: string;
  teamSize: number;
  primaryUseCase: string;
  tools: IToolSelectionInput[];
  currentTotalSpend: number;
  recommendedTotalSpend: number;
  monthlySavings: number;
  annualSavings: number;
  savingsPercentage: number;
  recommendations: string[];
  vendorComparisons: {
    toolName: string;
    currentPlan: string;
    currentCost: number;
    recommendedPlan: string;
    recommendedCost: number;
    recommendedVendor?: string;
    savings: number;
    reason: string;
  }[];
  aiSummary?: string;
  slug: string;
  createdAt: string;
}

export const auditService = {
  createAudit: async (data: IAuditRequest): Promise<IAuditResponse> => {
    const res = await api.post('/audits', data);
    return res.data.data;
  },
  
  getAuditBySlug: async (slug: string): Promise<IAuditResponse> => {
    const res = await api.get(`/audits/${slug}`);
    return res.data.data;
  },
};

export const leadService = {
  submitLead: async (data: ILeadRequest): Promise<{ status: string; message?: string }> => {
    const res = await api.post('/leads', data);
    return res.data;
  },
};
