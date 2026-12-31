import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/axiosInstance';
import { ENDPOINTS } from '@/config/endpoints';
import { unwrapList, unwrapPayload } from '@/api/responseAdapters';

export function useFaqs(filters = {}) {
  const params = {};
  if (filters.category && filters.category !== 'All') params.category = filters.category;
  if (filters.search) params.search = filters.search;

  return useQuery({
    queryKey: ['faqs', params],
    queryFn: async ({ signal }) => {
      const res = await api.get(ENDPOINTS.FAQS.BASE, { params, signal });
      return unwrapList(res.data);
    },
  });
}

export function useFaqsAdmin() {
  return useQuery({
    queryKey: ['faqs', 'admin'],
    staleTime: 60 * 1000,
    queryFn: async ({ signal }) => {
      const res = await api.get(ENDPOINTS.FAQS.ADMIN_ALL, { signal });
      return unwrapList(res.data);
    },
  });
}

export function useCreateFaq() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload) => {
      const res = await api.post(ENDPOINTS.FAQS.BASE, payload);
      return unwrapPayload(res.data);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['faqs'] }),
  });
}

export function useUpdateFaq() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }) => {
      const res = await api.put(ENDPOINTS.FAQS.BY_ID(id), data);
      return unwrapPayload(res.data);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['faqs'] }),
  });
}

export function useDeleteFaq() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const res = await api.delete(ENDPOINTS.FAQS.BY_ID(id));
      return unwrapPayload(res.data);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['faqs'] }),
  });
}
