import type { Scholarship } from '../types/scholarship';
import type {
  MatchSortOption,
  MatchTier,
  ScholarshipMatchResult,
  StudentProfile,
} from '../types/student';
import { formatINR, getEffectiveIncome } from '../utils/formatters';

function hasHardMismatch(
  scholarship: Scholarship,
  profile: StudentProfile,
  effectiveIncome: number | null
): { disqualified: boolean; reason?: string } {
  // 1. State domicile check
  if (profile.stateOfDomicile) {
    const stateOk =
      scholarship.eligibleStates.includes('All India') ||
      scholarship.eligibleStates.includes(profile.stateOfDomicile);
    if (!stateOk) {
      return {
        disqualified: true,
        reason: `Restricted to ${scholarship.eligibleStates.join(', ')}`,
      };
    }
  }

  // 2. Education level check
  if (profile.educationLevel) {
    if (!scholarship.educationLevels.includes(profile.educationLevel)) {
      return {
        disqualified: true,
        reason: `For ${scholarship.educationLevels.join(' / ')} students only`,
      };
    }
  }

  // 3. Social category check
  if (profile.category) {
    const isAllCategories = scholarship.eligibleCategories.includes('All Categories');
    const directCategoryMatch = scholarship.eligibleCategories.includes(profile.category);
    const minorityBonusMatch =
      scholarship.eligibleCategories.includes('Minority') &&
      profile.isMinorityCommunity === true;

    if (!isAllCategories && !directCategoryMatch && !minorityBonusMatch) {
      return {
        disqualified: true,
        reason: `Category limited to ${scholarship.eligibleCategories.join(', ')}`,
      };
    }
  }

  // 4. Gender check
  if (
    scholarship.genderEligibility !== 'All' &&
    profile.gender &&
    profile.gender !== 'Prefer not to say' &&
    scholarship.genderEligibility !== profile.gender
  ) {
    return {
      disqualified: true,
      reason: `Designated for ${scholarship.genderEligibility} applicants`,
    };
  }

  // 5. Disability requirement check
  if (scholarship.disabilityRequired) {
    if (profile.disabilityStatus === 'No') {
      return {
        disqualified: true,
        reason: 'Requires benchmark disability certification (40%+)',
      };
    }
  }

  // 6. Course check
  if (
    profile.courseOrStream &&
    profile.courseOrStream !== 'General / Any Stream' &&
    !scholarship.eligibleCourses.includes('All Courses')
  ) {
    if (!scholarship.eligibleCourses.includes(profile.courseOrStream)) {
      return {
        disqualified: true,
        reason: `Restricted to specific courses (${scholarship.eligibleCourses.slice(0, 2).join(', ')})`,
      };
    }
  }

  // 7. Income ceiling check (hard disqualify only if clearly over ceiling by > 15% when exact income given)
  if (
    scholarship.maxIncome !== null &&
    effectiveIncome !== null &&
    profile.exactAnnualIncome !== null &&
    effectiveIncome > scholarship.maxIncome
  ) {
    return {
      disqualified: true,
      reason: `Annual family income exceeds ceiling of ${formatINR(scholarship.maxIncome)}`,
    };
  }

  // If income came from a range and even the lower range floor is clearly above maxIncome
  if (
    scholarship.maxIncome !== null &&
    profile.exactAnnualIncome === null &&
    profile.incomeRange
  ) {
    const rangeLowerBounds: Record<string, number> = {
      below_1l: 0,
      '1l_to_2_5l': 100001,
      '2_5l_to_4_5l': 250001,
      '4_5l_to_8l': 450001,
      above_8l: 800001,
    };
    const lowerBound = rangeLowerBounds[profile.incomeRange] ?? 0;
    if (lowerBound > scholarship.maxIncome) {
      return {
        disqualified: true,
        reason: `Selected income bracket starts above ${formatINR(scholarship.maxIncome)} ceiling`,
      };
    }
  }

  return { disqualified: false };
}

export function evaluateScholarshipMatch(
  scholarship: Scholarship,
  profile: StudentProfile
): ScholarshipMatchResult | null {
  const { value: effectiveIncome, isRangeEstimate, label: incomeLabel } =
    getEffectiveIncome(profile);

  const hardCheck = hasHardMismatch(scholarship, profile, effectiveIncome);
  if (hardCheck.disqualified) {
    return null;
  }

  const reasonsForMatching: string[] = [];
  const conditionsRequiringConfirmation: string[] = [];
  const mismatchNotes: string[] = [];
  let score = 50;

  // State match
  if (profile.stateOfDomicile) {
    if (scholarship.eligibleStates.includes(profile.stateOfDomicile)) {
      reasonsForMatching.push(`Available for ${profile.stateOfDomicile} domicile students`);
      score += 12;
    } else if (scholarship.eligibleStates.includes('All India')) {
      reasonsForMatching.push('Open nationwide across all Indian states');
      score += 8;
    }
  } else {
    conditionsRequiringConfirmation.push(
      `Confirm domicile eligibility (${scholarship.eligibleStates.join(', ')})`
    );
  }

  // Education level
  if (profile.educationLevel && scholarship.educationLevels.includes(profile.educationLevel)) {
    reasonsForMatching.push(`Matches your education level (${profile.educationLevel})`);
    score += 10;
  }

  // Social category
  if (profile.category) {
    if (scholarship.eligibleCategories.includes(profile.category)) {
      reasonsForMatching.push(`Specifically covers ${profile.category} category applicants`);
      score += 10;
    } else if (
      scholarship.eligibleCategories.includes('Minority') &&
      profile.isMinorityCommunity === true
    ) {
      reasonsForMatching.push('Matches notified minority community preference');
      score += 10;
    } else if (scholarship.eligibleCategories.includes('All Categories')) {
      reasonsForMatching.push('Open to all social categories');
      score += 6;
    }
  }

  // Income verification
  if (scholarship.maxIncome === null) {
    reasonsForMatching.push('No upper family income limit listed (Demo rule)');
    score += 6;
  } else if (effectiveIncome !== null) {
    if (!isRangeEstimate && effectiveIncome <= scholarship.maxIncome) {
      reasonsForMatching.push(
        `Family income (${incomeLabel}) is within the ${formatINR(scholarship.maxIncome)} ceiling`
      );
      score += 10;
    } else if (isRangeEstimate) {
      const rangeUpperBounds: Record<string, number> = {
        below_1l: 100000,
        '1l_to_2_5l': 250000,
        '2_5l_to_4_5l': 450000,
        '4_5l_to_8l': 800000,
        above_8l: 1500000,
      };
      const upperBound = rangeUpperBounds[profile.incomeRange] ?? effectiveIncome;
      if (upperBound <= scholarship.maxIncome) {
        reasonsForMatching.push(
          `Selected income range (${incomeLabel}) falls under the ${formatINR(scholarship.maxIncome)} cap`
        );
        score += 8;
      } else {
        conditionsRequiringConfirmation.push(
          `Your selected range (${incomeLabel}) overlaps the ${formatINR(scholarship.maxIncome)} income ceiling — verify exact certificate income`
        );
        score -= 4;
      }
    }
  } else {
    conditionsRequiringConfirmation.push(
      `Confirm annual family income does not exceed ${formatINR(scholarship.maxIncome)}`
    );
  }

  // Course & study year
  if (profile.courseOrStream) {
    if (scholarship.eligibleCourses.includes(profile.courseOrStream)) {
      reasonsForMatching.push(`Course stream (${profile.courseOrStream}) is explicitly listed`);
      score += 8;
    } else if (scholarship.eligibleCourses.includes('All Courses')) {
      reasonsForMatching.push('Eligible across general and specialized courses');
      score += 4;
    } else if (profile.courseOrStream === 'General / Any Stream') {
      conditionsRequiringConfirmation.push(
        `Confirm course eligibility: ${scholarship.eligibleCourses.slice(0, 3).join(', ')}`
      );
    }
  }

  if (profile.currentStudyYear) {
    if (scholarship.eligibleStudyYears.includes(profile.currentStudyYear)) {
      reasonsForMatching.push(`Current study year (${profile.currentStudyYear}) aligns with scheme`);
      score += 6;
    } else {
      conditionsRequiringConfirmation.push(
        `Scheme typically targets ${scholarship.eligibleStudyYears.join(', ')} — verify renewal or lateral entry eligibility`
      );
      score -= 8;
    }
  }

  // Institution type check
  if (profile.institutionType) {
    if (
      scholarship.institutionTypes.includes('Any Recognized') ||
      scholarship.institutionTypes.includes(profile.institutionType)
    ) {
      reasonsForMatching.push(`Institution type (${profile.institutionType}) is supported`);
      score += 4;
    } else {
      conditionsRequiringConfirmation.push(
        `Scheme usually requires ${scholarship.institutionTypes.join(' or ')} institution enrollment`
      );
      score -= 10;
    }
  }

  // Gender confirmation if Prefer not to say
  if (scholarship.genderEligibility !== 'All' && profile.gender === 'Prefer not to say') {
    conditionsRequiringConfirmation.push(
      `Confirm gender requirement (${scholarship.genderEligibility} applicants only)`
    );
  } else if (
    scholarship.genderEligibility === 'Female' &&
    profile.gender === 'Female'
  ) {
    reasonsForMatching.push("Eligible under girls' / women's scholarship criteria");
    score += 6;
  }

  // Disability match
  if (
    scholarship.disabilityRequired &&
    profile.disabilityStatus === 'Yes (40% or above benchmark disability)'
  ) {
    reasonsForMatching.push('Matches benchmark disability support category');
    score += 10;
  } else if (scholarship.disabilityRequired && !profile.disabilityStatus) {
    conditionsRequiringConfirmation.push(
      'Confirm benchmark disability certificate (40% or above)'
    );
  }

  // Scheme-specific optional signals (Step 4)
  if (scholarship.id.includes('single-girl-child')) {
    if (profile.isSingleGirlChild === true) {
      reasonsForMatching.push('Profile indicates Single Girl Child eligibility');
      score += 8;
    } else if (profile.isSingleGirlChild === false) {
      mismatchNotes.push('Single girl child condition not met');
      return null;
    } else {
      conditionsRequiringConfirmation.push(
        'Confirm Single Girl Child family criterion on official guidelines'
      );
    }
  }

  if (scholarship.id.includes('tea-tribes')) {
    conditionsRequiringConfirmation.push(
      'Confirm Tea Tribe / Ex-Tea Tribe community certificate requirement'
    );
  }

  if (scholarship.scholarshipType === 'Merit-based') {
    if (profile.previousExamPercentage !== null) {
      if (profile.previousExamPercentage >= 75) {
        reasonsForMatching.push(
          `Previous exam score (${profile.previousExamPercentage}%) is competitive for merit cutoffs`
        );
        score += 6;
      } else {
        conditionsRequiringConfirmation.push(
          `Previous exam score (${profile.previousExamPercentage}%) may be near merit threshold — check exact board percentile cutoff`
        );
        score -= 6;
      }
    } else {
      conditionsRequiringConfirmation.push(
        'Confirm minimum previous exam percentage / percentile merit requirement'
      );
    }
  }

  // Status bonus so Open schemes rank higher by default
  if (scholarship.applicationStatus === 'Open') {
    score += 6;
  } else if (scholarship.applicationStatus === 'Closed') {
    score -= 12;
    conditionsRequiringConfirmation.push(
      'Current cycle is marked Closed — monitor for next academic cycle opening'
    );
  }

  const boundedScore = Math.max(25, Math.min(99, score));

  let tier: MatchTier;
  let matchLabel: string;

  if (
    conditionsRequiringConfirmation.length === 0 &&
    scholarship.applicationStatus !== 'Closed' &&
    boundedScore >= 78
  ) {
    tier = 'eligible';
    matchLabel = 'Likely Eligible';
  } else if (conditionsRequiringConfirmation.length <= 1 && boundedScore >= 65) {
    tier = 'possibly_eligible';
    matchLabel = 'Possibly Eligible';
  } else {
    tier = 'needs_confirmation';
    matchLabel = 'Needs Confirmation';
  }

  return {
    scholarship,
    tier,
    matchScore: boundedScore,
    matchLabel,
    reasonsForMatching,
    conditionsRequiringConfirmation,
    mismatchNotes,
  };
}

export function matchScholarshipsForStudent(
  scholarships: Scholarship[],
  profile: StudentProfile,
  sortBy: MatchSortOption = 'best_match'
): ScholarshipMatchResult[] {
  const published = scholarships.filter((item) => item.published);
  const results: ScholarshipMatchResult[] = [];

  for (const scholarship of published) {
    const evaluated = evaluateScholarshipMatch(scholarship, profile);
    if (evaluated) {
      results.push(evaluated);
    }
  }

  return sortMatchResults(results, sortBy);
}

export function sortMatchResults(
  results: ScholarshipMatchResult[],
  sortBy: MatchSortOption
): ScholarshipMatchResult[] {
  const tierRank: Record<MatchTier, number> = {
    eligible: 0,
    possibly_eligible: 1,
    needs_confirmation: 2,
  };

  return [...results].sort((a, b) => {
    switch (sortBy) {
      case 'best_match': {
        if (tierRank[a.tier] !== tierRank[b.tier]) {
          return tierRank[a.tier] - tierRank[b.tier];
        }
        return b.matchScore - a.matchScore;
      }
      case 'closing_soon': {
        const aClosed = a.scholarship.applicationStatus === 'Closed' ? 1 : 0;
        const bClosed = b.scholarship.applicationStatus === 'Closed' ? 1 : 0;
        if (aClosed !== bClosed) return aClosed - bClosed;
        return a.scholarship.applicationDeadline.localeCompare(
          b.scholarship.applicationDeadline
        );
      }
      case 'recently_updated':
        return b.scholarship.lastVerifiedDate.localeCompare(
          a.scholarship.lastVerifiedDate
        );
      default:
        return 0;
    }
  });
}
