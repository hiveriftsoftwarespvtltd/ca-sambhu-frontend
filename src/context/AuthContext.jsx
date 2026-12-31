import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import api, { configureApiAuth } from '@/api/axiosInstance';
import { ENDPOINTS } from '@/config/endpoints';
import { unwrapAuthLogin, unwrapAuthProfile } from '@/api/responseAdapters';

const SESSION_TOKEN_KEY = 'skco_session_token';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const [token, setToken] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_TOKEN_KEY) || null;
    } catch {
      return null;
    }
  });
  const [user, setUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(Boolean(token));

  const tokenRef = useRef(token);
  tokenRef.current = token;

  const persistToken = useCallback((nextToken) => {
    tokenRef.current = nextToken;
    setToken(nextToken);
    try {
      if (nextToken) {
        sessionStorage.setItem(SESSION_TOKEN_KEY, nextToken);
      } else {
        sessionStorage.removeItem(SESSION_TOKEN_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const clearSession = useCallback(
    (showMessage = false) => {
      persistToken(null);
      setUser(null);
      queryClient.clear();
      if (showMessage) {
        toast.error('Your session has expired. Please sign in again.');
      }
    },
    [persistToken, queryClient],
  );

  useEffect(() => {
    configureApiAuth({
      tokenGetter: () => tokenRef.current,
      unauthorizedHandler: () => clearSession(true),
    });
  }, [clearSession]);

  useEffect(() => {
    let active = true;

    async function restoreProfile() {
      if (!tokenRef.current) {
        setIsInitializing(false);
        return;
      }

      try {
        const res = await api.get(ENDPOINTS.AUTH.ME);
        const profile = unwrapAuthProfile(res.data);
        if (active) {
          setUser(profile);
        }
      } catch {
        if (active) {
          clearSession(false);
        }
      } finally {
        if (active) {
          setIsInitializing(false);
        }
      }
    }

    restoreProfile();
    return () => {
      active = false;
    };
  }, [clearSession]);

  const login = useCallback(
    async ({ email, password }) => {
      const res = await api.post(ENDPOINTS.AUTH.LOGIN, { email, password });
      const { accessToken, user: loginUser, message } = unwrapAuthLogin(res.data);

      if (!accessToken) {
        throw new Error('Authentication succeeded but no token was returned by the server.');
      }

      persistToken(accessToken);
      setUser(loginUser);
      queryClient.invalidateQueries({ queryKey: ['auth', 'profile'] });
      return { user: loginUser, message };
    },
    [persistToken, queryClient],
  );

  const logout = useCallback(() => {
    clearSession(false);
    toast.success('You have been signed out.');
  }, [clearSession]);

  const refreshProfile = useCallback(async () => {
    const res = await api.get(ENDPOINTS.AUTH.ME);
    const profile = unwrapAuthProfile(res.data);
    setUser(profile);
    return profile;
  }, []);

  const value = {
    user,
    token,
    isAuthenticated: Boolean(user && token),
    isAdmin: Boolean(user && user.role === 'admin'),
    isInitializing,
    login,
    logout,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
