import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Calendar,
  CheckCircle2,
  SlidersHorizontal,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { matchScholarshipsForStudent } from '../services/matchingEngine';
import type {
  MatchSortOption,
  MatchTier,
  ScholarshipMatchResult,
} from '../types/student';
import { StatusText } from '../components/common/StatusText';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { EmptyState } from '../components/common/EmptyState';
import {
  formatDate,
  formatDeadlineRelative,
  getEffectiveIncome,
} from '../utils/formatters';

function MatchResultCard({ item }: { item: ScholarshipMatchResult }) {
  const { isSaved, toggleSaveScholarship } = useApp();
  const { scholarship } = item;
  const saved = isSaved(scholarship.id);

  const tierTone =
    item.tier === 'eligible'
      ? 'text-teal-800'
      : item.tier === 'possibly_eligible'
        ? 'text-navy-800'
        : 'text-amber-800';

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 flex-1">
          {/* Quiet unboxed kicker */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
            <span className={`font-semibold ${tierTone}`}>{item.matchLabel}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <StatusText status={scholarship.applicationStatus} />
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="text-slate-500">{scholarship.providerLevel}</span>
          </div>

          <h3 className="mt-2 text-lg font-bold text-slate-900 leading-snug">
            <Link
              to={`/scholarships/${scholarship.id}`}
              className="hover:text-navy-800 transition-colors"
            >
              {scholarship.name}
            </Link>
          </h3>
          <p className="mt-0.5 text-sm text-slate-600">{scholarship.provider}</p>

          <div className="mt-4 grid grid-cols-1 gap-3 border-y border-slate-100 py-3.5 sm:grid-cols-2 text-xs">
            <div>
              <span className="text-slate-500 block">Amount or Benefits</span>
              <span className="mt-0.5 block font-semibold text-slate-900">
                {scholarship.amountOrBenefits}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Application Deadline</span>
              <span className="mt-0.5 inline-flex items-center gap-1.5 font-mono font-medium text-slate-900 tabular-nums">
                <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {formatDate(scholarship.applicationDeadline)} (
                {formatDeadlineRelative(
                  scholarship.applicationDeadline,
                  scholarship.applicationStatus
                )}
                )
              </span>
            </div>
          </div>

          {/* Match Reasons & Confirmation Conditions */}
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 text-xs">
            <div>
              <p className="font-semibold text-slate-800 mb-2">
                Why this scholarship matched
              </p>
              <ul className="space-y-1.5 text-slate-700">
                {item.reasonsForMatching.map((reason, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-teal-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            {item.conditionsRequiringConfirmation.length > 0 && (
              <div>
                <p className="font-semibold text-amber-900 mb-2">
                  Conditions requiring confirmation
                </p>
                <ul className="space-y-1.5 text-slate-700">
                  {item.conditionsRequiringConfirmation.map((cond, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <AlertCircle
                        className="h-3.5 w-3.5 text-amber-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{cond}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Right actions */}
        <div className="flex sm:flex-row lg:flex-col items-stretch gap-2.5 lg:w-44 shrink-0 pt-2 lg:pt-0">
          <Link
            to={`/scholarships/${scholarship.id}`}
            className="inline-flex flex-1 lg:flex-none items-center justify-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-navy-800 whitespace-nowrap"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => toggleSaveScholarship(scholarship.id)}
            aria-pressed={saved}
            className={`inline-flex flex-1 lg:flex-none items-center justify-center gap-1.5 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              saved
                ? 'border-teal-300 bg-teal-50 text-teal-900 hover:bg-teal-100'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {saved ? (
              <>
                <BookmarkCheck className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Save</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export function MatchingResults() {
  const { publishedScholarships, studentProfile } = useApp();
  const [sortBy, setSortBy] = useState<MatchSortOption>('best_match');
  const [activeTier, setActiveTier] = useState<'all' | MatchTier>('all');

  const allMatches = useMemo(() => {
    if (!studentProfile) return [];
    return matchScholarshipsForStudent(
      publishedScholarships,
      studentProfile,
      sortBy
    );
  }, [publishedScholarships, studentProfile, sortBy]);

  const grouped = useMemo(() => {
    return {
      eligible: allMatches.filter((m) => m.tier === 'eligible'),
      possibly_eligible: allMatches.filter((m) => m.tier === 'possibly_eligible'),
      needs_confirmation: allMatches.filter((m) => m.tier === 'needs_confirmation'),
    };
  }, [allMatches]);

  if (!studentProfile) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <EmptyState
          title="Complete your eligibility profile to see matched scholarships"
          description="Tell us your domicile state, category, family income range, and academic stream to see tailored Assam and Central scholarship matches."
          action={
            <Link
              to="/find-scholarships"
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
            >
              <span>Start Eligibility Finder</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
      </div>
    );
  }

  const incomeSummary = getEffectiveIncome(studentProfile).label;

  const allSections: {
    key: MatchTier;
    title: string;
    subtitle: string;
    items: ScholarshipMatchResult[];
  }[] = [
    {
      key: 'eligible',
      title: 'Eligible Scholarships (Likely Match)',
      subtitle: 'All primary profile criteria align with published demo rules.',
      items: grouped.eligible,
    },
    {
      key: 'possibly_eligible',
      title: 'Possibly Eligible Scholarships',
      subtitle:
        'Strong profile match with one minor criterion or merit cutoff to double-check.',
      items: grouped.possibly_eligible,
    },
    {
      key: 'needs_confirmation',
      title: 'Scholarships With Conditions Requiring Confirmation',
      subtitle:
        'Additional scheme-specific rules, cycle status, or income overlap should be verified officially.',
      items: grouped.needs_confirmation,
    },
  ];

  const sectionsToRender = allSections.filter((sec) =>
    activeTier === 'all' ? sec.items.length > 0 : sec.key === activeTier
  );

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-4rem)] pb-16">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold text-teal-800">
                Indicative Eligibility Matches
              </p>
              <h1
                className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-950"
                data-testid="match-count-heading"
              >
                {allMatches.length} Matching{' '}
                {allMatches.length === 1 ? 'Scholarship' : 'Scholarships'} Found
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-slate-600">
                Profile: {studentProfile.stateOfDomicile || 'Any state'} ·{' '}
                {studentProfile.category || 'Any category'} ·{' '}
                {studentProfile.educationLevel || 'Any level'} ·{' '}
                {studentProfile.courseOrStream || 'Any course'} · Income:{' '}
                <span className="font-mono tabular-nums">{incomeSummary}</span>
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                to="/find-scholarships"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50 whitespace-nowrap"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Edit Profile</span>
              </Link>
              <Link
                to="/scholarships"
                className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                Browse All
              </Link>
            </div>
          </div>

          {/* Summary Breakdown Strip */}
          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-100 pt-5">
            <div>
              <p className="font-mono text-2xl font-bold text-teal-800 tabular-nums">
                {grouped.eligible.length}
              </p>
              <p className="text-xs text-slate-600">Likely eligible</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-navy-900 tabular-nums">
                {grouped.possibly_eligible.length}
              </p>
              <p className="text-xs text-slate-600">Possibly eligible</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-amber-800 tabular-nums">
                {grouped.needs_confirmation.length}
              </p>
              <p className="text-xs text-slate-600">Needs confirmation</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Results Body */}
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8 space-y-6">
        {/* Mandatory Disclaimer */}
        <DisclaimerBanner
          tone="caution"
          message="Eligibility results are indicative and based on published scholarship criteria. Final eligibility is determined by the scholarship provider."
        />

        {/* Filter Tabs & Sort Bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/60 p-1"
            role="tablist"
            aria-label="Filter matches by eligibility tier"
          >
            {(
              [
                { key: 'all', label: `All (${allMatches.length})` },
                { key: 'eligible', label: `Likely Eligible (${grouped.eligible.length})` },
                {
                  key: 'possibly_eligible',
                  label: `Possibly Eligible (${grouped.possibly_eligible.length})`,
                },
                {
                  key: 'needs_confirmation',
                  label: `Needs Confirmation (${grouped.needs_confirmation.length})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTier === tab.key}
                onClick={() => setActiveTier(tab.key)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTier === tab.key
                    ? 'bg-white text-navy-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="match-sort" className="text-xs font-medium text-slate-600">
              Sort by
            </label>
            <select
              id="match-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as MatchSortOption)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-800 focus:outline-none"
            >
              <option value="best_match">Best eligibility match</option>
              <option value="closing_soon">Closing soon</option>
              <option value="recently_updated">Recently updated</option>
            </select>
          </div>
        </div>

        {allMatches.length === 0 ? (
          <EmptyState
            title="No direct matches found for your exact criteria"
            description="Your selected state, category, income, or course combination did not directly match our demo records. Try editing your profile or exploring the full scholarship catalog."
            action={
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/find-scholarships"
                  className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  Update Eligibility Profile
                </Link>
                <Link
                  to="/scholarships"
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Browse All Scholarships
                </Link>
              </div>
            }
          />
        ) : (
          <div className="space-y-10">
            {sectionsToRender.map((section) => (
              <section key={section.key}>
                <div className="mb-4">
                  <h2 className="text-base font-bold text-slate-900">
                    {section.title}
                  </h2>
                  <p className="text-xs text-slate-600">{section.subtitle}</p>
                </div>

                {section.items.length === 0 ? (
                  <p className="rounded-xl border border-slate-200 bg-white px-5 py-6 text-sm text-slate-500">
                    No scholarships fall in this tier for your current profile.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {section.items.map((item) => (
                      <MatchResultCard key={item.scholarship.id} item={item} />
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
