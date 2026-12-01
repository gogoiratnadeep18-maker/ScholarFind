import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Calendar,
  Clock,
  LogOut,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { matchScholarshipsForStudent } from '../services/matchingEngine';
import { sortScholarships } from '../services/scholarshipService';
import {
  calculateProfileCompletion,
  formatDate,
  formatDeadlineRelative,
} from '../utils/formatters';
import { StatusText } from '../components/common/StatusText';
import { ScholarshipCard } from '../components/scholarships/ScholarshipCard';

export function Dashboard() {
  const {
    publishedScholarships,
    savedIds,
    recentlyViewedIds,
    studentProfile,
    demoUser,
    toggleSaveScholarship,
    signOutDemo,
  } = useApp();

  const completion = useMemo(
    () => calculateProfileCompletion(studentProfile),
    [studentProfile]
  );

  const savedScholarships = useMemo(
    () =>
      savedIds
        .map((id) => publishedScholarships.find((s) => s.id === id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [savedIds, publishedScholarships]
  );

  const recentlyViewed = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => publishedScholarships.find((s) => s.id === id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item))
        .slice(0, 4),
    [recentlyViewedIds, publishedScholarships]
  );

  const upcomingDeadlines = useMemo(() => {
    const openOrUpcoming = publishedScholarships.filter(
      (s) => s.applicationStatus === 'Open' || s.applicationStatus === 'Upcoming'
    );
    return sortScholarships(openOrUpcoming, 'deadline_asc').slice(0, 5);
  }, [publishedScholarships]);

  const suggestedScholarships = useMemo(() => {
    if (studentProfile) {
      return matchScholarshipsForStudent(
        publishedScholarships,
        studentProfile,
        'best_match'
      )
        .slice(0, 4)
        .map((m) => m.scholarship);
    }
    return publishedScholarships
      .filter((s) => s.applicationStatus === 'Open')
      .slice(0, 4);
  }, [publishedScholarships, studentProfile]);

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-4rem)] pb-16">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold text-teal-800">
                Student Dashboard
              </p>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-950">
                Welcome{demoUser ? `, ${demoUser.fullName}` : ' to Your Scholarship Hub'}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {demoUser
                  ? `Signed in locally as ${demoUser.email}. Track your saved schemes, matches, and deadlines.`
                  : 'You are viewing the dashboard as a guest. Saved scholarships and eligibility answers persist locally in this browser.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                to="/find-scholarships"
                className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 whitespace-nowrap"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>
                  {studentProfile ? 'Update Eligibility' : 'Start Eligibility Finder'}
                </span>
              </Link>

              {demoUser ? (
                <button
                  type="button"
                  onClick={signOutDemo}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50 whitespace-nowrap"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Body */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8 space-y-8">
        {/* Top Row: Profile Completion + Quick Metrics */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Eligibility Profile Completion
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  {completion.percentage === 100
                    ? 'Your eligibility profile is complete and ready for instant matching.'
                    : 'Complete your basic, financial, and academic details to unlock accurate matches.'}
                </p>
              </div>
              <span className="font-mono text-xl font-bold text-teal-800 tabular-nums shrink-0">
                {completion.percentage}%
              </span>
            </div>

            <div
              className="mt-4 h-2 w-full rounded-full bg-slate-100 overflow-hidden"
              role="progressbar"
              aria-valuenow={completion.percentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Profile completion"
            >
              <div
                className="h-full bg-teal-700 transition-all duration-200"
                style={{ width: `${completion.percentage}%` }}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-500">
                {completion.completedFields} of {completion.totalFields} profile inputs
                completed
              </p>
              <div className="flex items-center gap-3">
                {studentProfile && (
                  <Link
                    to="/matches"
                    className="text-xs font-semibold text-teal-800 hover:underline"
                  >
                    View My Matches →
                  </Link>
                )}
                <Link
                  to="/find-scholarships"
                  className="text-xs font-semibold text-navy-900 hover:underline"
                >
                  {studentProfile ? 'Edit Profile' : 'Complete Profile'}
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 grid grid-cols-3 gap-4 items-center">
            <div>
              <p className="font-mono text-2xl font-bold text-navy-900 tabular-nums">
                {savedScholarships.length}
              </p>
              <p className="mt-1 text-xs text-slate-600">Saved schemes</p>
            </div>
            <div className="border-l border-slate-100 pl-4">
              <p className="font-mono text-2xl font-bold text-teal-800 tabular-nums">
                {recentlyViewed.length}
              </p>
              <p className="mt-1 text-xs text-slate-600">Recently viewed</p>
            </div>
            <div className="border-l border-slate-100 pl-4">
              <p className="font-mono text-2xl font-bold text-navy-900 tabular-nums">
                {upcomingDeadlines.length}
              </p>
              <p className="mt-1 text-xs text-slate-600">Active deadlines</p>
            </div>
          </div>
        </div>

        {/* Saved Scholarships + Upcoming Deadlines */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Saved Scholarships */}
          <section className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <Bookmark className="h-4 w-4 text-navy-800" aria-hidden="true" />
                <h2 className="text-base font-bold text-slate-900">
                  Saved Scholarships
                </h2>
              </div>
              <Link
                to="/scholarships"
                className="text-xs font-semibold text-navy-900 hover:underline"
              >
                Browse more
              </Link>
            </div>

            {savedScholarships.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/70 px-5 py-8 text-center">
                <p className="text-sm font-medium text-slate-800">
                  No saved scholarships yet
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Bookmark any scheme while browsing or viewing matches to keep track
                  of its deadline here.
                </p>
                <Link
                  to="/scholarships"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800"
                >
                  <span>Explore Scholarships</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {savedScholarships.map((item) => (
                  <li
                    key={item.id}
                    className="py-4 first:pt-1 last:pb-1 flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <StatusText status={item.applicationStatus} />
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          Closes {formatDate(item.applicationDeadline)}
                        </span>
                      </div>
                      <Link
                        to={`/scholarships/${item.id}`}
                        className="mt-1 block text-sm font-semibold text-slate-900 hover:text-navy-800"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-slate-600">
                        {item.amountOrBenefits}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSaveScholarship(item.id)}
                      aria-label={`Remove ${item.name} from saved scholarships`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-red-50 hover:border-red-200 hover:text-red-700 shrink-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Upcoming Deadlines + Recently Viewed */}
          <div className="lg:col-span-5 space-y-6">
            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <h2 className="text-base font-bold text-slate-900">
                  Upcoming Deadlines
                </h2>
              </div>

              <ul className="divide-y divide-slate-100">
                {upcomingDeadlines.map((item) => (
                  <li
                    key={item.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <Link
                        to={`/scholarships/${item.id}`}
                        className="block text-sm font-medium text-slate-900 hover:text-navy-800 truncate"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-slate-500">
                        {formatDeadlineRelative(
                          item.applicationDeadline,
                          item.applicationStatus
                        )}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-800 tabular-nums shrink-0">
                      {formatDate(item.applicationDeadline)}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <h2 className="text-base font-bold text-slate-900">
                  Recently Viewed
                </h2>
              </div>

              {recentlyViewed.length === 0 ? (
                <p className="text-xs text-slate-500">
                  Scholarships you inspect will appear here for quick reference.
                </p>
              ) : (
                <ul className="space-y-2.5 text-sm">
                  {recentlyViewed.map((item) => (
                    <li key={item.id}>
                      <Link
                        to={`/scholarships/${item.id}`}
                        className="flex items-center justify-between gap-2 text-slate-800 hover:text-navy-800"
                      >
                        <span className="truncate font-medium">{item.name}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-slate-400 shrink-0"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>

        {/* Suggested Scholarships */}
        <section>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {studentProfile
                  ? 'Suggested Based on Your Eligibility Profile'
                  : 'Suggested Open Scholarships'}
              </h2>
              <p className="text-xs text-slate-600">
                {studentProfile
                  ? 'Top indicative matches calculated from your saved profile.'
                  : 'Complete the Eligibility Finder for personalized recommendations.'}
              </p>
            </div>
            <Link
              to={studentProfile ? '/matches' : '/find-scholarships'}
              className="text-xs font-semibold text-navy-900 hover:underline whitespace-nowrap"
            >
              {studentProfile ? 'See all matches →' : 'Personalize suggestions →'}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {suggestedScholarships.map((item) => (
              <ScholarshipCard key={item.id} scholarship={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
