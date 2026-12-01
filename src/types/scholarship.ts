export type ApplicationStatus = 'Open' | 'Upcoming' | 'Closed';

export type SocialCategory =
  | 'General'
  | 'SC'
  | 'ST'
  | 'OBC'
  | 'EWS'
  | 'Minority'
  | 'All Categories';

export type EducationLevel =
  | 'School'
  | 'Undergraduate'
  | 'Postgraduate'
  | 'Diploma'
  | 'Doctoral';

export type ScholarshipType =
  | 'Merit-based'
  | 'Need-based'
  | 'Category-based'
  | 'Course-specific';

export type GenderEligibility = 'All' | 'Female' | 'Male' | 'Other';

export type VerificationStatus = 'Verified (Demo)' | 'Pending Review' | 'Needs Update';

export type ScholarshipCategoryTag =
  | 'Merit-based'
  | 'Need-based'
  | 'SC/ST/OBC'
  | 'Minority'
  | "Girls' scholarships"
  | 'Technical education'
  | 'State scholarships'
  | 'Disability scholarships';

export interface Scholarship {
  id: string;
  name: string;
  provider: string;
  providerLevel:
    | 'Central Government'
    | 'Assam State Government'
    | 'State Government'
    | 'AICTE / Statutory Body'
    | 'Public Trust (Demo)';
  description: string;
  academicYear: string;
  amountOrBenefits: string;
  estimatedAnnualValueInr: number;
  applicationStartDate: string; // ISO YYYY-MM-DD
  applicationDeadline: string; // ISO YYYY-MM-DD
  applicationStatus: ApplicationStatus;
  eligibleStates: string[]; // e.g., ['Assam'], ['All India'], ['Karnataka']
  eligibleCategories: SocialCategory[];
  educationLevels: EducationLevel[];
  scholarshipType: ScholarshipType;
  categoryTags: ScholarshipCategoryTag[];
  eligibleCourses: string[]; // e.g., ['All Courses'], ['Engineering / B.Tech']
  minIncome: number | null;
  maxIncome: number | null;
  eligibleStudyYears: string[];
  genderEligibility: GenderEligibility;
  disabilityRequired: boolean;
  institutionTypes: (
    | 'Government / Public'
    | 'Government-Aided'
    | 'Private Recognized'
    | 'Any Recognized'
  )[];
  academicRequirements: string;
  otherEligibilityConditions: string[];
  requiredDocuments?: string[];
  officialSourceUrl: string;
  officialApplicationUrl: string;
  demoDataNotice: string;
  lastVerifiedDate: string; // ISO YYYY-MM-DD
  verificationStatus: VerificationStatus;
  published: boolean;
  featured?: boolean;
}

export interface ScholarshipFilters {
  search: string;
  status: ApplicationStatus | '';
  state: string;
  category: SocialCategory | '';
  educationLevel: EducationLevel | '';
  scholarshipType: ScholarshipType | '';
  maxIncomeLimit: number | null;
  course: string;
  deadlineWindow: '' | 'closing_30' | 'closing_60' | 'closing_90';
  categoryTag?: ScholarshipCategoryTag | '';
}

export type ScholarshipSortOption =
  | 'deadline_asc'
  | 'updated_desc'
  | 'amount_desc'
  | 'name_asc';

export interface VerificationQueueItem {
  id: string;
  scholarshipId: string;
  scholarshipName: string;
  fieldLabel: string;
  fieldKey: keyof Scholarship;
  previousValue: string;
  proposedValue: string;
  sourceName: string;
  sourceUrl: string;
  submittedAt: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  reviewedAt?: string;
  reviewerNote?: string;
}
