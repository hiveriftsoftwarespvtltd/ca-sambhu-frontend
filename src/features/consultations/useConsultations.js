import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/axiosInstance';
import { ENDPOINTS } from '@/config/endpoints';
import { unwrapList, unwrapPayload } from '@/api/responseAdapters';

export function useConsultationsAdmin() {
  return useQuery({
    queryKey: ['consultations', 'admin'],
    staleTime: 30 * 1000,
    queryFn: async ({ signal }) => {
      const res = await api.get(ENDPOINTS.CONSULTATIONS.ADMIN_ALL, { signal });
      return unwrapList(res.data);
    },
  });
}

export function useCreateConsultation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload) => {
      const res = await api.post(ENDPOINTS.CONSULTATIONS.BASE, payload);
      return unwrapPayload(res.data);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['consultations'] });
    },
  });
}

export function useUpdateConsultation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }) => {
      const res = await api.patch(ENDPOINTS.CONSULTATIONS.BY_ID(id), data);
      return unwrapPayload(res.data);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['consultations'] });
    },
  });
}

export function useDeleteConsultation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const res = await api.delete(ENDPOINTS.CONSULTATIONS.BY_ID(id));
      return unwrapPayload(res.data);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['consultations'] });
    },
  });
}
