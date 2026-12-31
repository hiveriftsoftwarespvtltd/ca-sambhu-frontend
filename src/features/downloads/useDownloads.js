import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/axiosInstance';
import { ENDPOINTS } from '@/config/endpoints';
import { unwrapList, unwrapPayload } from '@/api/responseAdapters';

export function useDownloadsAdmin() {
  return useQuery({
    queryKey: ['downloads', 'admin'],
    staleTime: 60 * 1000,
    queryFn: async ({ signal }) => {
      const res = await api.get(ENDPOINTS.DOWNLOADS.ADMIN_ALL, { signal });
      return unwrapList(res.data);
    },
  });
}

export function useCreateDownload() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload) => {
      const res = await api.post(ENDPOINTS.DOWNLOADS.BASE, payload);
      return unwrapPayload(res.data);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['downloads'] }),
  });
}

export function useUpdateDownload() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }) => {
      const res = await api.put(ENDPOINTS.DOWNLOADS.BY_ID(id), data);
      return unwrapPayload(res.data);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['downloads'] }),
  });
}

export function useDeleteDownload() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const res = await api.delete(ENDPOINTS.DOWNLOADS.BY_ID(id));
      return unwrapPayload(res.data);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['downloads'] }),
  });
}
