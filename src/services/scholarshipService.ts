import type {
  Scholarship,
  ScholarshipFilters,
  ScholarshipSortOption,
} from '../types/scholarship';
import { daysUntilDate } from '../utils/formatters';

export const DEFAULT_SCHOLARSHIP_FILTERS: ScholarshipFilters = {
  search: '',
  status: '',
  state: '',
  category: '',
  educationLevel: '',
  scholarshipType: '',
  maxIncomeLimit: null,
  course: '',
  deadlineWindow: '',
  categoryTag: '',
};

export function filterScholarships(
  scholarships: Scholarship[],
  filters: ScholarshipFilters,
  options?: { includeUnpublished?: boolean; referenceDate?: Date }
): Scholarship[] {
  const includeUnpublished = options?.includeUnpublished ?? false;
  const referenceDate = options?.referenceDate ?? new Date();
  const query = filters.search.trim().toLowerCase();

  return scholarships.filter((item) => {
    if (!includeUnpublished && !item.published) {
      return false;
    }

    if (query) {
      const searchable = [
        item.name,
        item.provider,
        item.description,
        item.providerLevel,
        item.scholarshipType,
        ...item.eligibleStates,
        ...item.eligibleCategories,
        ...item.educationLevels,
        ...item.eligibleCourses,
        ...item.categoryTags,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) {
        return false;
      }
    }

    if (filters.status && item.applicationStatus !== filters.status) {
      return false;
    }

    if (filters.state) {
      if (filters.state === 'All India') {
        if (!item.eligibleStates.includes('All India')) {
          return false;
        }
      } else if (filters.state === 'Other Indian States') {
        const isOtherStateSpecific =
          !item.eligibleStates.includes('All India') &&
          item.eligibleStates.some((s) => s !== 'Assam');
        if (!isOtherStateSpecific) {
          return false;
        }
      } else {
        const matchesState =
          item.eligibleStates.includes('All India') ||
          item.eligibleStates.includes(filters.state);
        if (!matchesState) {
          return false;
        }
      }
    }

    if (filters.category) {
      const matchesCategory =
        item.eligibleCategories.includes('All Categories') ||
        item.eligibleCategories.includes(filters.category);
      if (!matchesCategory) {
        return false;
      }
    }

    if (filters.educationLevel) {
      if (!item.educationLevels.includes(filters.educationLevel)) {
        return false;
      }
    }

    if (filters.scholarshipType && item.scholarshipType !== filters.scholarshipType) {
      return false;
    }

    if (filters.categoryTag) {
      if (!item.categoryTags.includes(filters.categoryTag)) {
        return false;
      }
    }

    if (filters.maxIncomeLimit !== null && filters.maxIncomeLimit > 0) {
      // Student has income up to filters.maxIncomeLimit; keep schemes with no ceiling or ceiling >= user's selected limit
      if (item.maxIncome !== null && item.maxIncome < filters.maxIncomeLimit) {
        return false;
      }
    }

    if (filters.course) {
      const matchesCourse =
        item.eligibleCourses.includes('All Courses') ||
        item.eligibleCourses.includes(filters.course);
      if (!matchesCourse) {
        return false;
      }
    }

    if (filters.deadlineWindow) {
      if (item.applicationStatus === 'Closed') {
        return false;
      }
      const daysLeft = daysUntilDate(item.applicationDeadline, referenceDate);
      if (daysLeft < 0) {
        return false;
      }
      const maxDays =
        filters.deadlineWindow === 'closing_30'
          ? 30
          : filters.deadlineWindow === 'closing_60'
            ? 60
            : 90;
      if (daysLeft > maxDays) {
        return false;
      }
    }

    return true;
  });
}

export function sortScholarships(
  scholarships: Scholarship[],
  sortBy: ScholarshipSortOption
): Scholarship[] {
  const statusRank: Record<Scholarship['applicationStatus'], number> = {
    Open: 0,
    Upcoming: 1,
    Closed: 2,
  };

  return [...scholarships].sort((a, b) => {
    switch (sortBy) {
      case 'deadline_asc': {
        if (statusRank[a.applicationStatus] !== statusRank[b.applicationStatus]) {
          return statusRank[a.applicationStatus] - statusRank[b.applicationStatus];
        }
        return a.applicationDeadline.localeCompare(b.applicationDeadline);
      }
      case 'updated_desc':
        return b.lastVerifiedDate.localeCompare(a.lastVerifiedDate);
      case 'amount_desc':
        return b.estimatedAnnualValueInr - a.estimatedAnnualValueInr;
      case 'name_asc':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });
}

export function getPlatformSummaryMetrics(scholarships: Scholarship[]) {
  const published = scholarships.filter((s) => s.published);
  const openCount = published.filter((s) => s.applicationStatus === 'Open').length;
  const upcomingCount = published.filter((s) => s.applicationStatus === 'Upcoming').length;
  const closedCount = published.filter((s) => s.applicationStatus === 'Closed').length;
  const categoriesSet = new Set(published.flatMap((s) => s.categoryTags));

  return {
    totalListed: published.length,
    currentlyOpen: openCount,
    upcoming: upcomingCount,
    closed: closedCount,
    categoriesCovered: categoriesSet.size,
  };
}
