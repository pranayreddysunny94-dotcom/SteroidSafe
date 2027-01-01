/**
 * Centralized LocalStorage keys and safe JSON helpers for SteroidSafe.
 * All data stays strictly inside the user's current browser.
 */

export const STORAGE_KEYS = {
  THEME: 'steroidsafe_theme',
  QUIZ_HISTORY: 'steroidsafe_quiz_history',
  MYTH_PROGRESS: 'steroidsafe_myth_progress',
  FITNESS_PLAN: 'steroidsafe_fitness_plan',
  FEEDBACK: 'steroidsafe_feedback',
  USER_PROGRESS: 'steroidsafe_user_progress',
  AUTH_USERS: 'steroidsafe_demo_users',
  AUTH_SESSION: 'steroidsafe_demo_session',
  ADMIN_ACCOUNT: 'steroidsafe_demo_admin_account',
  ADMIN_SESSION: 'steroidsafe_demo_admin_session',
  REGISTRATIONS: 'steroidsafe_registrations',
};

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(key) {
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function createEmptyWeeklyPlan() {
  return {
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: [],
    Saturday: [],
    Sunday: [],
  };
}

export function trackVisitedModule(moduleSlug) {
  const current = readStorage(STORAGE_KEYS.USER_PROGRESS, {
    visitedModules: [],
    lastVisited: null,
  });
  const visitedSet = new Set(current.visitedModules || []);
  visitedSet.add(moduleSlug);
  writeStorage(STORAGE_KEYS.USER_PROGRESS, {
    visitedModules: Array.from(visitedSet),
    lastVisited: new Date().toISOString(),
  });
}
