import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  fetchCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from '../api/authApi';
import { extractApiError } from '../api/apiClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      const profile = await fetchCurrentUser();
      setUser(profile);
      return profile;
    } catch {
      setUser(null);
      return null;
    }
  }, []);

  // Restore session on page load via HttpOnly JWT cookie (/api/auth/me)
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const profile = await fetchCurrentUser();
        if (active) setUser(profile);
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setInitializing(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // Automatically clear UI state if backend returns 401 (expired/invalid token)
  useEffect(() => {
    const onUnauthorized = () => {
      setUser(null);
    };
    window.addEventListener('steroidsafe:unauthorized', onUnauthorized);
    return () => window.removeEventListener('steroidsafe:unauthorized', onUnauthorized);
  }, []);

  const register = useCallback(async (payload) => {
    try {
      const data = await registerUser(payload);
      setUser(data.user);
      return { ok: true, user: data.user, message: data.message };
    } catch (error) {
      return { ok: false, error: extractApiError(error, 'Registration failed.') };
    }
  }, []);

  const login = useCallback(async (payload) => {
    try {
      const data = await loginUser(payload);
      setUser(data.user);
      return { ok: true, user: data.user, message: data.message };
    } catch (error) {
      return { ok: false, error: extractApiError(error, 'Invalid email or password.') };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutUser();
    } catch {
      // Clear local user state even if server call fails
    } finally {
      setUser(null);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      setUser,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'ADMIN',
      initializing,
      register,
      login,
      logout,
      refreshUser,
    }),
    [user, initializing, register, login, logout, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }
  return ctx;
}
