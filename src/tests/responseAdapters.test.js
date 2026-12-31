import { describe, it, expect } from 'vitest';
import {
  unwrapEnvelope,
  unwrapList,
  unwrapAuthLogin,
  unwrapAuthProfile,
} from '@/api/responseAdapters';

describe('responseAdapters', () => {
  it('unwraps standard TransformInterceptor envelope', () => {
    const res = { success: true, statusCode: 200, data: [{ _id: '1', title: 'Test' }] };
    expect(unwrapEnvelope(res)).toEqual([{ _id: '1', title: 'Test' }]);
    expect(unwrapList(res)).toHaveLength(1);
  });

  it('unwraps double-wrapped consultations list', () => {
    const res = {
      success: true,
      statusCode: 200,
      data: { success: true, statusCode: 200, data: [{ _id: 'c1', name: 'A' }] },
    };
    expect(unwrapList(res)).toEqual([{ _id: 'c1', name: 'A' }]);
  });

  it('unwraps auth login payload cleanly', () => {
    const res = {
      success: true,
      statusCode: 200,
      data: {
        success: true,
        message: 'ok',
        accessToken: 'jwt-token',
        user: { id: 'u1', email: 'a@b.com', role: 'admin' },
      },
    };
    const out = unwrapAuthLogin(res);
    expect(out.accessToken).toBe('jwt-token');
    expect(out.user.role).toBe('admin');
  });

  it('unwraps auth profile payload cleanly', () => {
    const res = {
      success: true,
      statusCode: 200,
      data: { success: true, user: { id: 'u1', email: 'a@b.com', role: 'admin' } },
    };
    expect(unwrapAuthProfile(res).email).toBe('a@b.com');
  });
});
