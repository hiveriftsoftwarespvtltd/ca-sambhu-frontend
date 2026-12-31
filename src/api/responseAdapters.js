/**
 * Normalizes responses from the NestJS backend.
 * Global TransformInterceptor wraps every response as { success, statusCode, data }.
 * Some controllers (Auth, Consultations, Upload) also return { success, data, ... },
 * creating a double wrapper. These helpers safely unwrap both shapes.
 */

export function unwrapEnvelope(responseData) {
  if (responseData && typeof responseData === 'object' && 'data' in responseData && 'statusCode' in responseData) {
    return responseData.data;
  }
  return responseData;
}

export function unwrapPayload(responseData) {
  const first = unwrapEnvelope(responseData);
  if (first && typeof first === 'object' && 'data' in first && 'success' in first) {
    return first.data;
  }
  return first;
}

export function unwrapList(responseData) {
  const payload = unwrapPayload(responseData);
  return Array.isArray(payload) ? payload : [];
}

export function unwrapAuthLogin(responseData) {
  const inner = unwrapEnvelope(responseData);
  return {
    accessToken: inner?.accessToken || inner?.data?.accessToken || null,
    user: inner?.user || inner?.data?.user || null,
    message: inner?.message || 'Signed in successfully.',
  };
}

export function unwrapAuthProfile(responseData) {
  const inner = unwrapEnvelope(responseData);
  return inner?.user || inner?.data?.user || inner || null;
}
