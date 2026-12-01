import type { Scholarship, VerificationQueueItem } from '../types/scholarship';
import type { DemoUser, StudentProfile } from '../types/student';

const KEYS = {
  SAVED_IDS: 'scholarfind_saved_ids_v1',
  RECENTLY_VIEWED: 'scholarfind_recent_ids_v1',
  STUDENT_PROFILE: 'scholarfind_student_profile_v1',
  DEMO_USER: 'scholarfind_demo_user_v1',
  SCHOLARSHIPS: 'scholarfind_scholarships_v1',
  VERIFICATION_QUEUE: 'scholarfind_verification_queue_v1',
} as const;

function canUseStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function readJson<T>(key: string, fallback: T): T {
  if (!canUseStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota / private browsing storage errors
  }
}

export const storageService = {
  getSavedIds(): string[] {
    return readJson<string[]>(KEYS.SAVED_IDS, []);
  },
  setSavedIds(ids: string[]): void {
    writeJson(KEYS.SAVED_IDS, ids);
  },

  getRecentlyViewedIds(): string[] {
    return readJson<string[]>(KEYS.RECENTLY_VIEWED, []);
  },
  setRecentlyViewedIds(ids: string[]): void {
    writeJson(KEYS.RECENTLY_VIEWED, ids);
  },

  getStudentProfile(): StudentProfile | null {
    return readJson<StudentProfile | null>(KEYS.STUDENT_PROFILE, null);
  },
  setStudentProfile(profile: StudentProfile | null): void {
    if (profile === null) {
      if (canUseStorage()) window.localStorage.removeItem(KEYS.STUDENT_PROFILE);
      return;
    }
    writeJson(KEYS.STUDENT_PROFILE, profile);
  },

  getDemoUser(): DemoUser | null {
    return readJson<DemoUser | null>(KEYS.DEMO_USER, null);
  },
  setDemoUser(user: DemoUser | null): void {
    if (user === null) {
      if (canUseStorage()) window.localStorage.removeItem(KEYS.DEMO_USER);
      return;
    }
    writeJson(KEYS.DEMO_USER, user);
  },

  getScholarships(fallback: Scholarship[]): Scholarship[] {
    const stored = readJson<Scholarship[] | null>(KEYS.SCHOLARSHIPS, null);
    return stored && stored.length > 0 ? stored : fallback;
  },
  setScholarships(scholarships: Scholarship[]): void {
    writeJson(KEYS.SCHOLARSHIPS, scholarships);
  },

  getVerificationQueue(fallback: VerificationQueueItem[]): VerificationQueueItem[] {
    const stored = readJson<VerificationQueueItem[] | null>(
      KEYS.VERIFICATION_QUEUE,
      null
    );
    return stored && stored.length > 0 ? stored : fallback;
  },
  setVerificationQueue(items: VerificationQueueItem[]): void {
    writeJson(KEYS.VERIFICATION_QUEUE, items);
  },
};
