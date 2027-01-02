import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { readStorage, removeStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';
import {
  EMAIL_REGEX,
  generateSaltHex,
  hashPassword,
  normalizeEmail,
  sanitizeUser,
  validatePassword,
} from '../utils/authUtils';
import { createRegistrationForUser } from '../utils/registrationUtils';

/**
 * Frontend-only demonstration AuthContext.
 * Stores demo accounts and sessions strictly in the current browser's LocalStorage
 * using salted SHA-256 hashing (never plain-text passwords).
 *
 * NOT PRODUCTION SECURITY: Real user accounts require a trusted backend server.
 */
const AuthContext = createContext(null);

function readSessionStorage() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEYS.AUTH_SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeSessionStorage(value) {
  try {
    window.sessionStorage.setItem(STORAGE_KEYS.AUTH_SESSION, JSON.stringify(value));
  } catch {
    // Ignore
  }
}

function clearSessionStorage() {
  try {
    window.sessionStorage.removeItem(STORAGE_KEYS.AUTH_SESSION);
  } catch {
    // Ignore
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const users = readStorage(STORAGE_KEYS.AUTH_USERS, []);
    const session = readStorage(STORAGE_KEYS.AUTH_SESSION, null) || readSessionStorage();
    const list = Array.isArray(users) ? users : [];
    const match = session?.userId ? list.find((u) => u.id === session.userId) : null;
    if (match) {
      setUser(sanitizeUser(match));
    } else if (session) {
      removeStorage(STORAGE_KEYS.AUTH_SESSION);
      clearSessionStorage();
    }
    setInitializing(false);
  }, []);

  const persistSession = useCallback((userId, rememberMe = true) => {
    const session = { userId, rememberMe: Boolean(rememberMe), createdAt: new Date().toISOString() };
    if (rememberMe) {
      clearSessionStorage();
      writeStorage(STORAGE_KEYS.AUTH_SESSION, session);
    } else {
      removeStorage(STORAGE_KEYS.AUTH_SESSION);
      writeSessionStorage(session);
    }
  }, []);

  const register = useCallback(
    async ({ fullName, email, password, confirmPassword, ageGroup, occupation, city }) => {
      const cleanName = String(fullName || '').trim();
      const cleanEmail = normalizeEmail(email);

      if (cleanName.length < 2) {
        return { ok: false, error: 'Full name must be at least 2 characters.' };
      }
      if (!EMAIL_REGEX.test(cleanEmail)) {
        return { ok: false, error: 'Please enter a valid email address.' };
      }
      const pwErr = validatePassword(password);
      if (pwErr) return { ok: false, error: pwErr };
      if (password !== confirmPassword) {
        return { ok: false, error: 'Passwords do not match.' };
      }

      const users = readStorage(STORAGE_KEYS.AUTH_USERS, []);
      const list = Array.isArray(users) ? users : [];
      if (list.some((u) => u.email === cleanEmail)) {
        return {
          ok: false,
          error: 'An account with this email already exists in this browser.',
        };
      }

      const salt = generateSaltHex();
      const passwordHash = await hashPassword(password, salt);
      const now = new Date().toISOString();

      const record = {
        id: `demo-user-${Date.now()}`,
        fullName: cleanName,
        name: cleanName,
        email: cleanEmail,
        ageGroup: ageGroup || '18–24',
        occupation: occupation || 'Student',
        city: String(city || '').trim() || 'Not specified',
        salt,
        passwordHash,
        createdAt: now,
        updatedAt: now,
      };

      writeStorage(STORAGE_KEYS.AUTH_USERS, [record, ...list]);
      createRegistrationForUser(
        { id: record.id, name: record.fullName, email: record.email },
        { ageGroup: record.ageGroup, occupation: record.occupation, city: record.city }
      );
      persistSession(record.id, true);

      const safe = {
        id: record.id,
        fullName: record.fullName,
        name: record.fullName,
        email: record.email,
        ageGroup: record.ageGroup,
        occupation: record.occupation,
        city: record.city,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
      };
      setUser(safe);
      return { ok: true, user: safe };
    },
    [persistSession]
  );

  const login = useCallback(
    async ({ email, password, rememberMe = true }) => {
      const cleanEmail = normalizeEmail(email);
      if (!EMAIL_REGEX.test(cleanEmail)) {
        return { ok: false, error: 'Please enter a valid email address.' };
      }
      if (!password) {
        return { ok: false, error: 'Please enter your password.' };
      }

      const users = readStorage(STORAGE_KEYS.AUTH_USERS, []);
      const record = (Array.isArray(users) ? users : []).find((u) => u.email === cleanEmail);
      if (!record) {
        return {
          ok: false,
          error: 'Invalid email or password. Demo accounts exist only in this browser.',
        };
      }

      const hash = await hashPassword(password, record.salt);
      if (hash !== record.passwordHash) {
        return { ok: false, error: 'Invalid email or password.' };
      }

      persistSession(record.id, rememberMe);
      const safe = {
        id: record.id,
        fullName: record.fullName || record.name,
        name: record.fullName || record.name,
        email: record.email,
        ageGroup: record.ageGroup || '18–24',
        occupation: record.occupation || 'Student',
        city: record.city || 'Not specified',
        createdAt: record.createdAt,
        updatedAt: record.updatedAt || record.createdAt,
      };
      setUser(safe);
      return { ok: true, user: safe };
    },
    [persistSession]
  );

  const logout = useCallback(() => {
    removeStorage(STORAGE_KEYS.AUTH_SESSION);
    clearSessionStorage();
    setUser(null);
  }, []);

  const updateProfile = useCallback(
    ({ fullName, ageGroup, occupation, city }) => {
      const cleanName = String(fullName || '').trim();
      if (cleanName.length < 2) {
        return { ok: false, error: 'Full name must be at least 2 characters.' };
      }
      if (!user) return { ok: false, error: 'You must be signed in.' };

      const users = readStorage(STORAGE_KEYS.AUTH_USERS, []);
      const list = Array.isArray(users) ? users : [];
      const updatedAt = new Date().toISOString();
      const nextUsers = list.map((u) =>
        u.id === user.id
          ? {
              ...u,
              fullName: cleanName,
              name: cleanName,
              ageGroup: ageGroup || u.ageGroup,
              occupation: occupation || u.occupation,
              city: String(city || '').trim() || u.city,
              updatedAt,
            }
          : u
      );
      writeStorage(STORAGE_KEYS.AUTH_USERS, nextUsers);

      const updatedUser = {
        ...user,
        fullName: cleanName,
        name: cleanName,
        ageGroup: ageGroup || user.ageGroup,
        occupation: occupation || user.occupation,
        city: String(city || '').trim() || user.city,
        updatedAt,
      };
      setUser(updatedUser);
      return { ok: true, user: updatedUser };
    },
    [user]
  );

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      initializing,
      register,
      login,
      logout,
      updateProfile,
    }),
    [user, initializing, register, login, logout, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside an AuthProvider.');
  return ctx;
}
