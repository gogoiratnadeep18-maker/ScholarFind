import type { IncomeRangeKey, StudentProfile } from '../types/student';

export const INDIAN_STATES: string[] = [
  'Assam',
  'Arunachal Pradesh',
  'Andhra Pradesh',
  'Bihar',
  'Chhattisgarh',
  'Delhi (NCT)',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu & Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

export const COURSE_STREAMS: string[] = [
  'Class 9–10 (Secondary)',
  'Class 11–12 (Higher Secondary)',
  'Engineering / B.Tech',
  'Diploma / Polytechnic',
  'Science (B.Sc / M.Sc)',
  'Arts & Humanities (BA / MA)',
  'Commerce & Management (B.Com / BBA / MBA)',
  'Medical & Allied Health (MBBS / Nursing / Pharmacy)',
  'Law (LLB / BA LLB)',
  'Computer Applications (BCA / MCA)',
  'Research / PhD',
  'General / Any Stream',
];

export const STUDY_YEARS: string[] = [
  'Class 9–10',
  'Class 11–12',
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  '5th Year / Final',
  'Research Fellow',
];

export const INCOME_RANGE_OPTIONS: {
  key: Exclude<IncomeRangeKey, ''>;
  label: string;
  representativeValue: number;
  maxBound: number;
}[] = [
  { key: 'below_1l', label: 'Below ₹1,00,000', representativeValue: 85000, maxBound: 100000 },
  { key: '1l_to_2_5l', label: '₹1,00,000 – ₹2,50,000', representativeValue: 200000, maxBound: 250000 },
  { key: '2_5l_to_4_5l', label: '₹2,50,001 – ₹4,50,000', representativeValue: 350000, maxBound: 450000 },
  { key: '4_5l_to_8l', label: '₹4,50,001 – ₹8,00,000', representativeValue: 650000, maxBound: 800000 },
  { key: 'above_8l', label: 'Above ₹8,00,000', representativeValue: 1000000, maxBound: 1500000 },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(isoDate: string): string {
  if (!isoDate) return 'TBD';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function daysUntilDate(isoDate: string, referenceDate: Date = new Date()): number {
  const target = new Date(`${isoDate}T23:59:59`);
  if (Number.isNaN(target.getTime())) return 0;
  const diffMs = target.getTime() - referenceDate.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function formatDeadlineRelative(
  isoDate: string,
  status: 'Open' | 'Upcoming' | 'Closed',
  referenceDate: Date = new Date()
): string {
  if (status === 'Closed') return 'Applications closed';
  const days = daysUntilDate(isoDate, referenceDate);
  if (status === 'Upcoming') return `Closes ${formatDate(isoDate)}`;
  if (days < 0) return 'Deadline passed';
  if (days === 0) return 'Closes today';
  if (days === 1) return '1 day left';
  if (days <= 30) return `${days} days left`;
  return `Closes ${formatDate(isoDate)}`;
}

export function getEffectiveIncome(profile: StudentProfile): {
  value: number | null;
  isRangeEstimate: boolean;
  label: string;
} {
  if (
    profile.exactAnnualIncome !== null &&
    !Number.isNaN(profile.exactAnnualIncome) &&
    profile.exactAnnualIncome >= 0
  ) {
    return {
      value: profile.exactAnnualIncome,
      isRangeEstimate: false,
      label: formatINR(profile.exactAnnualIncome),
    };
  }
  const rangeOption = INCOME_RANGE_OPTIONS.find((item) => item.key === profile.incomeRange);
  if (rangeOption) {
    return {
      value: rangeOption.representativeValue,
      isRangeEstimate: true,
      label: rangeOption.label,
    };
  }
  return { value: null, isRangeEstimate: false, label: 'Not specified' };
}

export function calculateProfileCompletion(profile: StudentProfile | null): {
  percentage: number;
  completedFields: number;
  totalFields: number;
  missingSummary: string[];
} {
  if (!profile) {
    return {
      percentage: 0,
      completedFields: 0,
      totalFields: 10,
      missingSummary: ['Basic details', 'Annual family income', 'Academic details'],
    };
  }

  const checks: { filled: boolean; label: string }[] = [
    { filled: Boolean(profile.stateOfDomicile), label: 'State of domicile' },
    { filled: Boolean(profile.category), label: 'Social category' },
    { filled: Boolean(profile.gender), label: 'Gender' },
    { filled: Boolean(profile.disabilityStatus), label: 'Disability status' },
    {
      filled: profile.exactAnnualIncome !== null || Boolean(profile.incomeRange),
      label: 'Annual family income',
    },
    { filled: Boolean(profile.educationLevel), label: 'Education level' },
    { filled: Boolean(profile.courseOrStream), label: 'Course or stream' },
    { filled: Boolean(profile.currentStudyYear), label: 'Current study year' },
    { filled: Boolean(profile.institutionType), label: 'Institution type' },
    {
      filled:
        profile.previousExamPercentage !== null ||
        profile.isHosteller !== null ||
        profile.isFirstYearAdmission !== null,
      label: 'Additional academic context',
    },
  ];

  const completedFields = checks.filter((c) => c.filled).length;
  const totalFields = checks.length;
  const percentage = Math.round((completedFields / totalFields) * 100);
  const missingSummary = checks.filter((c) => !c.filled).map((c) => c.label);

  return { percentage, completedFields, totalFields, missingSummary };
}
