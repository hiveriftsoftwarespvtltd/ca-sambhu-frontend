import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/axiosInstance';
import { ENDPOINTS } from '@/config/endpoints';
import { unwrapList, unwrapPayload } from '@/api/responseAdapters';

export function useArticles(filters = {}) {
  const params = {};
  if (filters.category && filters.category !== 'All') params.category = filters.category;
  if (filters.search) params.search = filters.search;

  return useQuery({
    queryKey: ['articles', params],
    queryFn: async ({ signal }) => {
      const res = await api.get(ENDPOINTS.ARTICLES.BASE, { params, signal });
      return unwrapList(res.data);
    },
  });
}

export function useArticlesAdmin() {
  return useQuery({
    queryKey: ['articles', 'admin'],
    staleTime: 60 * 1000,
    queryFn: async ({ signal }) => {
      const res = await api.get(ENDPOINTS.ARTICLES.ADMIN_ALL, { signal });
      return unwrapList(res.data);
    },
  });
}

export function useArticleBySlug(slug) {
  return useQuery({
    queryKey: ['article', 'slug', slug],
    enabled: Boolean(slug),
    refetchOnWindowFocus: false,
    queryFn: async ({ signal }) => {
      const res = await api.get(ENDPOINTS.ARTICLES.BY_SLUG(slug), { signal });
      return unwrapPayload(res.data);
    },
  });
}

export function useArticleById(id) {
  return useQuery({
    queryKey: ['article', 'id', id],
    enabled: Boolean(id),
    queryFn: async ({ signal }) => {
      const res = await api.get(ENDPOINTS.ARTICLES.BY_ID(id), { signal });
      return unwrapPayload(res.data);
    },
  });
}

export function useCreateArticle() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload) => {
      const res = await api.post(ENDPOINTS.ARTICLES.BASE, payload);
      return unwrapPayload(res.data);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['articles'] });
    },
  });
}

export function useUpdateArticle() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }) => {
      const res = await api.put(ENDPOINTS.ARTICLES.BY_ID(id), data);
      return unwrapPayload(res.data);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['articles'] });
      qc.invalidateQueries({ queryKey: ['article'] });
    },
  });
}

export function useDeleteArticle() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const res = await api.delete(ENDPOINTS.ARTICLES.BY_ID(id));
      return unwrapPayload(res.data);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['articles'] });
    },
  });
}
