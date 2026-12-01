import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEMO_SCHOLARSHIPS } from '../data/scholarships';
import { INITIAL_VERIFICATION_QUEUE } from '../data/mockStudents';
import { storageService } from '../services/storageService';
import type {
  ApplicationStatus,
  Scholarship,
  VerificationQueueItem,
} from '../types/scholarship';
import type { DemoUser, StudentProfile } from '../types/student';

interface AppContextValue {
  scholarships: Scholarship[];
  publishedScholarships: Scholarship[];
  savedIds: string[];
  recentlyViewedIds: string[];
  studentProfile: StudentProfile | null;
  demoUser: DemoUser | null;
  verificationQueue: VerificationQueueItem[];
  isSaved: (id: string) => boolean;
  toggleSaveScholarship: (id: string) => void;
  recordRecentlyViewed: (id: string) => void;
  saveStudentProfile: (profile: StudentProfile | null) => void;
  signInDemo: (email: string, fullName?: string) => void;
  registerDemo: (fullName: string, email: string, domicileState?: string) => void;
  signOutDemo: () => void;
  addScholarship: (scholarship: Scholarship) => void;
  updateScholarship: (id: string, updates: Partial<Scholarship>) => void;
  togglePublishScholarship: (id: string) => void;
  updateScholarshipStatus: (id: string, status: ApplicationStatus) => void;
  approveVerificationItem: (itemId: string, note?: string) => void;
  rejectVerificationItem: (itemId: string, note?: string) => void;
  resetDemoState: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [scholarships, setScholarships] = useState<Scholarship[]>(() =>
    storageService.getScholarships(DEMO_SCHOLARSHIPS)
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    storageService.getSavedIds()
  );
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() =>
    storageService.getRecentlyViewedIds()
  );
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(() =>
    storageService.getStudentProfile()
  );
  const [demoUser, setDemoUser] = useState<DemoUser | null>(() =>
    storageService.getDemoUser()
  );
  const [verificationQueue, setVerificationQueue] = useState<VerificationQueueItem[]>(
    () => storageService.getVerificationQueue(INITIAL_VERIFICATION_QUEUE)
  );

  useEffect(() => {
    storageService.setScholarships(scholarships);
  }, [scholarships]);

  useEffect(() => {
    storageService.setSavedIds(savedIds);
  }, [savedIds]);

  useEffect(() => {
    storageService.setRecentlyViewedIds(recentlyViewedIds);
  }, [recentlyViewedIds]);

  useEffect(() => {
    storageService.setStudentProfile(studentProfile);
  }, [studentProfile]);

  useEffect(() => {
    storageService.setDemoUser(demoUser);
  }, [demoUser]);

  useEffect(() => {
    storageService.setVerificationQueue(verificationQueue);
  }, [verificationQueue]);

  const publishedScholarships = useMemo(
    () => scholarships.filter((item) => item.published),
    [scholarships]
  );

  const isSaved = (id: string) => savedIds.includes(id);

  const toggleSaveScholarship = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    );
  };

  const recordRecentlyViewed = (id: string) => {
    setRecentlyViewedIds((prev) => {
      const next = [id, ...prev.filter((item) => item !== id)].slice(0, 8);
      return next;
    });
  };

  const saveStudentProfile = (profile: StudentProfile | null) => {
    setStudentProfile(profile);
  };

  const signInDemo = (email: string, fullName?: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const derivedName =
      fullName?.trim() ||
      cleanEmail
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase());

    setDemoUser({
      id: `demo-${Date.now()}`,
      fullName: derivedName || 'Student User',
      email: cleanEmail,
      signedInAt: new Date().toISOString(),
    });
  };

  const registerDemo = (fullName: string, email: string, domicileState?: string) => {
    setDemoUser({
      id: `demo-${Date.now()}`,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      signedInAt: new Date().toISOString(),
      domicileState,
    });
  };

  const signOutDemo = () => {
    setDemoUser(null);
  };

  const addScholarship = (scholarship: Scholarship) => {
    setScholarships((prev) => [scholarship, ...prev]);
  };

  const updateScholarship = (id: string, updates: Partial<Scholarship>) => {
    const today = new Date().toISOString().slice(0, 10);
    setScholarships((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...updates, lastVerifiedDate: today } : item
      )
    );
  };

  const togglePublishScholarship = (id: string) => {
    setScholarships((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, published: !item.published } : item
      )
    );
  };

  const updateScholarshipStatus = (id: string, status: ApplicationStatus) => {
    const today = new Date().toISOString().slice(0, 10);
    setScholarships((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, applicationStatus: status, lastVerifiedDate: today }
          : item
      )
    );
  };

  const approveVerificationItem = (itemId: string, note?: string) => {
    const target = verificationQueue.find((q) => q.id === itemId);
    if (!target || target.status !== 'Pending') return;

    const today = new Date().toISOString().slice(0, 10);

    setVerificationQueue((prev) =>
      prev.map((q) =>
        q.id === itemId
          ? {
              ...q,
              status: 'Approved',
              reviewedAt: today,
              reviewerNote: note?.trim() || 'Approved after source review (Demo).',
            }
          : q
      )
    );

    // Reflect approved update in the scholarship record
    setScholarships((prev) =>
      prev.map((s) => {
        if (s.id !== target.scholarshipId) return s;
        const next: Scholarship = {
          ...s,
          lastVerifiedDate: today,
          verificationStatus: 'Verified (Demo)',
        };
        if (target.fieldKey === 'applicationDeadline') {
          next.applicationDeadline = target.proposedValue;
        } else if (target.fieldKey === 'amountOrBenefits') {
          next.amountOrBenefits = target.proposedValue;
        } else if (
          target.fieldKey === 'applicationStatus' &&
          (target.proposedValue === 'Open' ||
            target.proposedValue === 'Upcoming' ||
            target.proposedValue === 'Closed')
        ) {
          next.applicationStatus = target.proposedValue;
        } else if (target.fieldKey === 'maxIncome') {
          const parsed = Number(target.proposedValue);
          if (!Number.isNaN(parsed)) next.maxIncome = parsed;
        }
        return next;
      })
    );
  };

  const rejectVerificationItem = (itemId: string, note?: string) => {
    const today = new Date().toISOString().slice(0, 10);
    setVerificationQueue((prev) =>
      prev.map((q) =>
        q.id === itemId
          ? {
              ...q,
              status: 'Rejected',
              reviewedAt: today,
              reviewerNote: note?.trim() || 'Rejected — could not confirm against source (Demo).',
            }
          : q
      )
    );
  };

  const resetDemoState = () => {
    setScholarships(DEMO_SCHOLARSHIPS);
    setVerificationQueue(INITIAL_VERIFICATION_QUEUE);
  };

  const value: AppContextValue = {
    scholarships,
    publishedScholarships,
    savedIds,
    recentlyViewedIds,
    studentProfile,
    demoUser,
    verificationQueue,
    isSaved,
    toggleSaveScholarship,
    recordRecentlyViewed,
    saveStudentProfile,
    signInDemo,
    registerDemo,
    signOutDemo,
    addScholarship,
    updateScholarship,
    togglePublishScholarship,
    updateScholarshipStatus,
    approveVerificationItem,
    rejectVerificationItem,
    resetDemoState,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
