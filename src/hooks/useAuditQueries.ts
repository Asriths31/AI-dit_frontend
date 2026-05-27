import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { auditService, leadService, IAuditRequest, ILeadRequest } from '../services/api';

export const useCreateAuditMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: IAuditRequest) => auditService.createAudit(data),
    onSuccess: (data) => {
      // Pre-cache audit details for query hooks
      queryClient.setQueryData(['audit', data.slug], data);
    },
  });
};

export const useGetAuditQuery = (slug: string | undefined) => {
  return useQuery({
    queryKey: ['audit', slug],
    queryFn: () => auditService.getAuditBySlug(slug!),
    enabled: !!slug,
    retry: 1,
    staleTime: 1000 * 60 * 10, // 10 minutes cache freshness
  });
};

export const useSubmitLeadMutation = () => {
  return useMutation({
    mutationFn: (data: ILeadRequest) => leadService.submitLead(data),
  });
};
