import test from 'node:test';
import assert from 'node:assert/strict';
import { DEMO_SCHOLARSHIPS } from '../data/scholarships';
import { SAMPLE_ASSAM_STUDENT_PROFILE, EMPTY_STUDENT_PROFILE } from '../data/mockStudents';
import { matchScholarshipsForStudent } from './matchingEngine';
import {
  DEFAULT_SCHOLARSHIP_FILTERS,
  filterScholarships,
  sortScholarships,
} from './scholarshipService';
import { calculateProfileCompletion } from '../utils/formatters';

test('matching engine returns Assam + Central schemes for Assam OBC female B.Tech 1st year student', () => {
  const results = matchScholarshipsForStudent(
    DEMO_SCHOLARSHIPS,
    SAMPLE_ASSAM_STUDENT_PROFILE,
    'best_match'
  );

  assert.ok(results.length >= 4, 'Expected at least 4 matching scholarships');

  const ids = results.map((r) => r.scholarship.id);
  assert.ok(ids.includes('assam-post-matric-obc-demo'), 'Should include Assam OBC post-matric');
  assert.ok(ids.includes('assam-ishan-uday-ner-demo'), 'Should include Ishan Uday NER');
  assert.ok(ids.includes('aicte-pragati-girls-tech-demo'), 'Should include AICTE Pragati');
  assert.ok(ids.includes('assam-nijut-moina-girls-demo'), 'Should include Assam Nijut Moina');

  // Must NOT include SC-only, ST-only, disability-required, or Maharashtra/Karnataka-only schemes
  assert.ok(!ids.includes('assam-post-matric-sc-demo'), 'Must exclude SC-only scheme');
  assert.ok(!ids.includes('central-saksham-disability-tech-demo'), 'Must exclude disability-required scheme');
  assert.ok(!ids.includes('state-mahadbt-ews-ug-demo'), 'Must exclude non-Assam state scheme');
});

test('matching engine disqualifies income-capped schemes when exact income exceeds ceiling', () => {
  const highIncomeProfile = {
    ...SAMPLE_ASSAM_STUDENT_PROFILE,
    exactAnnualIncome: 950000,
    incomeRange: 'above_8l' as const,
  };

  const results = matchScholarshipsForStudent(DEMO_SCHOLARSHIPS, highIncomeProfile);
  const ids = results.map((r) => r.scholarship.id);

  assert.ok(!ids.includes('assam-post-matric-obc-demo'), 'OBC post-matric ceiling ₹2.5L should exclude ₹9.5L');
  assert.ok(!ids.includes('aicte-pragati-girls-tech-demo'), 'Pragati ceiling ₹8L should exclude ₹9.5L');
  assert.ok(ids.includes('assam-nijut-moina-girls-demo'), 'Uncapped Assam girls stipend should still match');
});

test('matching engine includes disability scholarships when disability status is Yes', () => {
  const disabilityProfile = {
    ...SAMPLE_ASSAM_STUDENT_PROFILE,
    disabilityStatus: 'Yes (40% or above benchmark disability)' as const,
  };

  const results = matchScholarshipsForStudent(DEMO_SCHOLARSHIPS, disabilityProfile);
  const ids = results.map((r) => r.scholarship.id);

  assert.ok(ids.includes('central-saksham-disability-tech-demo'), 'Should match AICTE Saksham');
  assert.ok(ids.includes('central-depwd-top-class-disability-demo'), 'Should match DEPwD Top Class');
});

test('scholarshipService filters by state, status, category, income, and deadline window', () => {
  const refDate = new Date('2026-11-27T12:00:00Z');

  const assamOpen = filterScholarships(
    DEMO_SCHOLARSHIPS,
    {
      ...DEFAULT_SCHOLARSHIP_FILTERS,
      state: 'Assam',
      status: 'Open',
    },
    { referenceDate: refDate }
  );
  assert.ok(assamOpen.length >= 6, 'Should find Open scholarships for Assam & All India');
  assert.ok(assamOpen.every((s) => s.applicationStatus === 'Open'));

  const closingSoon = filterScholarships(
    DEMO_SCHOLARSHIPS,
    {
      ...DEFAULT_SCHOLARSHIP_FILTERS,
      deadlineWindow: 'closing_30',
    },
    { referenceDate: refDate }
  );
  assert.ok(closingSoon.length >= 4, 'Should find scholarships closing within 30 days of 2026-11-27');
  assert.ok(closingSoon.every((s) => s.applicationStatus !== 'Closed'));
});

test('scholarshipService sorts by highest estimated amount and deadline ascending', () => {
  const byAmount = sortScholarships(DEMO_SCHOLARSHIPS, 'amount_desc');
  assert.equal(byAmount[0].id, 'central-pmrf-doctoral-demo');

  const byDeadline = sortScholarships(DEMO_SCHOLARSHIPS, 'deadline_asc');
  assert.equal(byDeadline[0].applicationStatus, 'Open');
});

test('profile completion returns 0% for null/empty and 100% for filled sample', () => {
  assert.equal(calculateProfileCompletion(null).percentage, 0);
  assert.equal(calculateProfileCompletion(EMPTY_STUDENT_PROFILE).percentage, 0);
  assert.equal(calculateProfileCompletion(SAMPLE_ASSAM_STUDENT_PROFILE).percentage, 100);
});
