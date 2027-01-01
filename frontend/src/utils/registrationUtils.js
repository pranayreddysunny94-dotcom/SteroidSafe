import { readStorage, STORAGE_KEYS, writeStorage } from './storage.js';

export const REGISTRATION_STATUS = {
  PENDING: 'Pending Verification',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
};

export const AGE_GROUPS = ['Below 18', '18–24', '25–34', '35 and above'];

export const OCCUPATIONS = [
  'Student',
  'Working professional',
  'Athlete',
  'Fitness enthusiast',
  'Other',
];

export function generateRegistrationId(existingList = []) {
  const year = new Date().getFullYear();
  const nextNumber = existingList.length + 1;
  return `SS-REG-${year}-${String(nextNumber).padStart(3, '0')}`;
}

export function getRegistrations() {
  const list = readStorage(STORAGE_KEYS.REGISTRATIONS, []);
  return Array.isArray(list) ? list : [];
}

export function saveRegistrations(list) {
  return writeStorage(STORAGE_KEYS.REGISTRATIONS, list);
}

/**
 * Creates a linked browser-local registration record for a newly registered
 * demo user account (separate from Google Forms).
 */
export function createRegistrationForUser(user, details = {}) {
  const current = getRegistrations();
  const alreadyExists = current.find(
    (r) => r.userId === user.id || r.email === user.email
  );
  if (alreadyExists) return alreadyExists;

  const record = {
    id: `reg-${Date.now()}`,
    registrationId: generateRegistrationId(current),
    userId: user.id,
    fullName: user.name,
    email: user.email,
    ageGroup: details.ageGroup || 'Not specified',
    occupation: details.occupation || 'Not specified',
    city: details.city || 'Not specified',
    registeredAt: new Date().toISOString(),
    status: REGISTRATION_STATUS.PENDING,
    reviewNote: '',
    reviewedAt: null,
    reviewedBy: null,
    isSampleDemo: false,
  };

  saveRegistrations([record, ...current]);
  return record;
}

export function updateUserRegistrationDetails(userId, email, details) {
  const current = getRegistrations();
  let updatedRecord = null;
  let found = false;

  const next = current.map((item) => {
    if (item.userId === userId || item.email === email) {
      found = true;
      updatedRecord = {
        ...item,
        fullName: details.fullName ?? item.fullName,
        ageGroup: details.ageGroup || item.ageGroup,
        occupation: details.occupation || item.occupation,
        city: details.city?.trim() || item.city,
      };
      return updatedRecord;
    }
    return item;
  });

  if (!found) {
    return createRegistrationForUser(
      { id: userId, name: details.fullName || 'Demo User', email },
      details
    );
  }

  saveRegistrations(next);
  return updatedRecord;
}

export function reviewRegistrationRecord(recordId, { status, reviewNote, reviewedBy }) {
  const current = getRegistrations();
  const reviewedAt = new Date().toISOString();
  let updated = null;

  const next = current.map((item) => {
    if (item.id === recordId) {
      updated = {
        ...item,
        status,
        reviewNote: String(reviewNote || '').trim(),
        reviewedAt,
        reviewedBy: reviewedBy || 'Demo Admin',
      };
      return updated;
    }
    return item;
  });

  saveRegistrations(next);
  return updated;
}

export function createSampleDemoRecords() {
  const current = getRegistrations();
  const now = Date.now();
  const samples = [
    {
      id: `sample-${now}-1`,
      registrationId: generateRegistrationId(current),
      userId: null,
      fullName: 'Sample Student (Demo)',
      email: 'student.demo@example.invalid',
      ageGroup: '18–24',
      occupation: 'Student',
      city: 'Pune',
      registeredAt: new Date(now - 86400000 * 3).toISOString(),
      status: REGISTRATION_STATUS.PENDING,
      reviewNote: '',
      reviewedAt: null,
      reviewedBy: null,
      isSampleDemo: true,
    },
    {
      id: `sample-${now}-2`,
      registrationId: generateRegistrationId([...current, {}]),
      userId: null,
      fullName: 'Sample Athlete (Demo)',
      email: 'athlete.demo@example.invalid',
      ageGroup: '18–24',
      occupation: 'Athlete',
      city: 'Bengaluru',
      registeredAt: new Date(now - 86400000 * 5).toISOString(),
      status: REGISTRATION_STATUS.APPROVED,
      reviewNote: 'Voluntary educational demo entry approved during walkthrough.',
      reviewedAt: new Date(now - 86400000 * 2).toISOString(),
      reviewedBy: 'Local Demo Admin',
      isSampleDemo: true,
    },
    {
      id: `sample-${now}-3`,
      registrationId: generateRegistrationId([...current, {}, {}]),
      userId: null,
      fullName: 'Sample Enthusiast (Demo)',
      email: 'enthusiast.demo@example.invalid',
      ageGroup: '25–34',
      occupation: 'Fitness enthusiast',
      city: 'Mumbai',
      registeredAt: new Date(now - 86400000 * 7).toISOString(),
      status: REGISTRATION_STATUS.REJECTED,
      reviewNote: 'Incomplete city/occupation details in demo review example.',
      reviewedAt: new Date(now - 86400000 * 4).toISOString(),
      reviewedBy: 'Local Demo Admin',
      isSampleDemo: true,
    },
  ];

  // Filter out duplicate sample emails if button clicked twice
  const existingEmails = new Set(current.map((r) => r.email));
  const uniqueNew = samples.filter((s) => !existingEmails.has(s.email));
  const next = [...uniqueNew, ...current];
  saveRegistrations(next);
  return { added: uniqueNew.length, records: next };
}
