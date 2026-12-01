import type { EducationLevel, Scholarship, SocialCategory } from './scholarship';

export type GenderOption = 'Female' | 'Male' | 'Other' | 'Prefer not to say';

export type DisabilityStatus = 'No' | 'Yes (40% or above benchmark disability)';

export type InstitutionType =
  | 'Government / Public'
  | 'Government-Aided'
  | 'Private Recognized';

export type IncomeRangeKey =
  | ''
  | 'below_1l'
  | '1l_to_2_5l'
  | '2_5l_to_4_5l'
  | '4_5l_to_8l'
  | 'above_8l';

export interface StudentProfile {
  // Step 1: Basic Information
  stateOfDomicile: string;
  category: Exclude<SocialCategory, 'All Categories'> | '';
  gender: GenderOption | '';
  disabilityStatus: DisabilityStatus | '';

  // Step 2: Financial Information
  exactAnnualIncome: number | null;
  incomeRange: IncomeRangeKey;

  // Step 3: Academic Information
  educationLevel: EducationLevel | '';
  courseOrStream: string;
  currentStudyYear: string;
  institutionType: InstitutionType | '';

  // Step 4: Additional Information (optional)
  previousExamPercentage: number | null;
  isFirstYearAdmission: boolean | null;
  isHosteller: boolean | null;
  isMinorityCommunity: boolean | null;
  isSingleGirlChild: boolean | null;
  parentsOccupationNote: string;
}

export type MatchTier = 'eligible' | 'possibly_eligible' | 'needs_confirmation';

export interface ScholarshipMatchResult {
  scholarship: Scholarship;
  tier: MatchTier;
  matchScore: number;
  matchLabel: string;
  reasonsForMatching: string[];
  conditionsRequiringConfirmation: string[];
  mismatchNotes: string[];
}

export type MatchSortOption = 'best_match' | 'closing_soon' | 'recently_updated';

export interface DemoUser {
  id: string;
  fullName: string;
  email: string;
  signedInAt: string;
  domicileState?: string;
}
