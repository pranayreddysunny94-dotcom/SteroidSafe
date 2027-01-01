import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { readStorage, removeStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';
import {
  EMAIL_REGEX,
  generateSaltHex,
  hashPassword,
  normalizeEmail,
  validatePassword,
} from '../utils/authUtils';

/**
 * Separate frontend-only Admin Authentication Context.
 *
 * SECURITY NOTICE:
 * Completely separate from normal user AuthContext, yet STILL strictly a
 * browser-local demonstration. Real admin verification requires a secure
 * backend server, role-based access control, strong password hashing, and
 * a shared database.
 */
const AdminAuthContext = createContext(null);

function sanitizeAdmin(record) {
  if (!record) return null;
  return {
    name: record.name,
    email: record.email,
    createdAt: record.createdAt,
  };
}

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [hasAdminAccount, setHasAdminAccount] = useState(false);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const account = readStorage(STORAGE_KEYS.ADMIN_ACCOUNT, null);
    const session = readStorage(STORAGE_KEYS.ADMIN_SESSION, null);
    setHasAdminAccount(Boolean(account?.email && account?.passwordHash));

    if (account && session && session.email === account.email) {
      setAdmin(sanitizeAdmin(account));
    } else if (session) {
      removeStorage(STORAGE_KEYS.ADMIN_SESSION);
    }
    setInitializing(false);
  }, []);

  const setupAdminAccount = useCallback(async ({ name, email, password, confirmPassword }) => {
    const cleanName = String(name || '').trim() || 'Demo Administrator';
    const cleanEmail = normalizeEmail(email);

    if (!EMAIL_REGEX.test(cleanEmail)) {
      return { ok: false, error: 'Please enter a valid admin email address.' };
    }
    const pwErr = validatePassword(password);
    if (pwErr) {
      return { ok: false, error: pwErr };
    }
    if (password !== confirmPassword) {
      return { ok: false, error: 'Passwords do not match.' };
    }

    const salt = generateSaltHex();
    const passwordHash = await hashPassword(password, salt);
    const account = {
      name: cleanName,
      email: cleanEmail,
      salt,
      passwordHash,
      createdAt: new Date().toISOString(),
    };

    writeStorage(STORAGE_KEYS.ADMIN_ACCOUNT, account);
    writeStorage(STORAGE_KEYS.ADMIN_SESSION, {
      email: cleanEmail,
      role: 'demo-admin',
      createdAt: new Date().toISOString(),
    });
    setHasAdminAccount(true);
    const safe = sanitizeAdmin(account);
    setAdmin(safe);
    return { ok: true, admin: safe };
  }, []);

  const loginAdmin = useCallback(async ({ email, password }) => {
    const cleanEmail = normalizeEmail(email);
    if (!EMAIL_REGEX.test(cleanEmail)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (!password) {
      return { ok: false, error: 'Please enter the demo admin password.' };
    }

    const account = readStorage(STORAGE_KEYS.ADMIN_ACCOUNT, null);
    if (!account) {
      return {
        ok: false,
        error: 'No local demo admin has been set up in this browser yet.',
      };
    }

    if (account.email !== cleanEmail) {
      return { ok: false, error: 'Invalid demo admin credentials.' };
    }

    const computed = await hashPassword(password, account.salt);
    if (computed !== account.passwordHash) {
      return { ok: false, error: 'Invalid demo admin credentials.' };
    }

    writeStorage(STORAGE_KEYS.ADMIN_SESSION, {
      email: account.email,
      role: 'demo-admin',
      createdAt: new Date().toISOString(),
    });
    const safe = sanitizeAdmin(account);
    setAdmin(safe);
    return { ok: true, admin: safe };
  }, []);

  const logoutAdmin = useCallback(() => {
    removeStorage(STORAGE_KEYS.ADMIN_SESSION);
    setAdmin(null);
  }, []);

  const resetLocalAdmin = useCallback(() => {
    removeStorage(STORAGE_KEYS.ADMIN_SESSION);
    removeStorage(STORAGE_KEYS.ADMIN_ACCOUNT);
    setAdmin(null);
    setHasAdminAccount(false);
  }, []);

  const value = useMemo(
    () => ({
      admin,
      isAdminAuthenticated: Boolean(admin),
      hasAdminAccount,
      initializing,
      setupAdminAccount,
      loginAdmin,
      logoutAdmin,
      resetLocalAdmin,
    }),
    [
      admin,
      hasAdminAccount,
      initializing,
      setupAdminAccount,
      loginAdmin,
      logoutAdmin,
      resetLocalAdmin,
    ]
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used inside an AdminAuthProvider.');
  }
  return ctx;
}
