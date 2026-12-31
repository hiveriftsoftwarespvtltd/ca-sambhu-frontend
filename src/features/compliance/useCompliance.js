import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/axiosInstance';
import { ENDPOINTS } from '@/config/endpoints';
import { unwrapList, unwrapPayload } from '@/api/responseAdapters';

export function useComplianceAdmin() {
  return useQuery({
    queryKey: ['compliance', 'admin'],
    staleTime: 60 * 1000,
    queryFn: async ({ signal }) => {
      const res = await api.get(ENDPOINTS.COMPLIANCE.ADMIN_ALL, { signal });
      return unwrapList(res.data);
    },
  });
}

export function useCreateCompliance() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload) => {
      const res = await api.post(ENDPOINTS.COMPLIANCE.BASE, payload);
      return unwrapPayload(res.data);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['compliance'] }),
  });
}

export function useUpdateCompliance() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }) => {
      const res = await api.put(ENDPOINTS.COMPLIANCE.BY_ID(id), data);
      return unwrapPayload(res.data);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['compliance'] }),
  });
}

export function useDeleteCompliance() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const res = await api.delete(ENDPOINTS.COMPLIANCE.BY_ID(id));
      return unwrapPayload(res.data);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['compliance'] }),
  });
}
