import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/axiosInstance';
import { ENDPOINTS } from '@/config/endpoints';
import { unwrapList, unwrapPayload } from '@/api/responseAdapters';

export function useHeroSlides() {
  return useQuery({
    queryKey: ['hero-slides'],
    staleTime: 2 * 60 * 1000,
    queryFn: async ({ signal }) => {
      const res = await api.get(ENDPOINTS.HERO_SLIDES.BASE, { signal });
      return unwrapList(res.data);
    },
  });
}

export function useHeroSlidesAdmin() {
  return useQuery({
    queryKey: ['hero-slides', 'admin'],
    staleTime: 30 * 1000,
    queryFn: async ({ signal }) => {
      const res = await api.get(ENDPOINTS.HERO_SLIDES.ADMIN_ALL, { signal });
      return unwrapList(res.data);
    },
  });
}

export function useCreateHeroSlide() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload) => {
      const res = await api.post(ENDPOINTS.HERO_SLIDES.BASE, payload);
      return unwrapPayload(res.data);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['hero-slides'] }),
  });
}

export function useUpdateHeroSlide() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }) => {
      const res = await api.put(ENDPOINTS.HERO_SLIDES.BY_ID(id), data);
      return unwrapPayload(res.data);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['hero-slides'] }),
  });
}

export function useDeleteHeroSlide() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const res = await api.delete(ENDPOINTS.HERO_SLIDES.BY_ID(id));
      return unwrapPayload(res.data);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['hero-slides'] }),
  });
}

export async function uploadHeroImage(file) {
  const formData = new FormData();
  formData.append('file', file);
  const res = await api.post(ENDPOINTS.UPLOAD.BASE, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  const payload = unwrapPayload(res.data);
  return payload?.url || res.data?.data?.url || null;
}
