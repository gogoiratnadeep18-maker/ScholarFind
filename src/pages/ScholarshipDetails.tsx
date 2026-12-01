import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Calendar,
  Check,
  CheckSquare,
  ExternalLink,
  Share2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusText } from '../components/common/StatusText';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { EmptyState } from '../components/common/EmptyState';
import { formatDate, formatDeadlineRelative, formatINR } from '../utils/formatters';

export function ScholarshipDetails() {
  const { id } = useParams<{ id: string }>();
  const {
    scholarships,
    isSaved,
    toggleSaveScholarship,
    recordRecentlyViewed,
  } = useApp();

  const [shareFeedback, setShareFeedback] = useState<'idle' | 'copied'>('idle');

  const scholarship = scholarships.find((s) => s.id === id);

  useEffect(() => {
    if (scholarship) {
      recordRecentlyViewed(scholarship.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scholarship?.id]);

  if (!scholarship) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <EmptyState
          title="Scholarship record not found"
          description="The scholarship you are looking for may have been removed or the URL is incorrect."
          action={
            <Link
              to="/scholarships"
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Scholarships</span>
            </Link>
          }
        />
      </div>
    );
  }

  const saved = isSaved(scholarship.id);
  const deadlineNote = formatDeadlineRelative(
    scholarship.applicationDeadline,
    scholarship.applicationStatus
  );

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setShareFeedback('copied');
      window.setTimeout(() => setShareFeedback('idle'), 2500);
    } catch {
      setShareFeedback('copied');
      window.setTimeout(() => setShareFeedback('idle'), 2500);
    }
  };

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-4rem)] pb-16">
      {/* Top breadcrumb & header */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <Link
            to="/scholarships"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-navy-900 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to scholarships</span>
          </Link>

          <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                <StatusText status={scholarship.applicationStatus} />
                <span aria-hidden="true">·</span>
                <span>{scholarship.providerLevel}</span>
                <span aria-hidden="true">·</span>
                <span>Academic Year {scholarship.academicYear}</span>
                <span aria-hidden="true">·</span>
                <span>{scholarship.scholarshipType}</span>
              </div>

              <h1 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-950 leading-tight text-balance">
                {scholarship.name}
              </h1>
              <p className="mt-2 text-sm font-medium text-slate-600">
                Provided by {scholarship.provider}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => toggleSaveScholarship(scholarship.id)}
                aria-pressed={saved}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                  saved
                    ? 'border-teal-300 bg-teal-50 text-teal-900 hover:bg-teal-100'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                {saved ? (
                  <>
                    <BookmarkCheck className="h-4 w-4 text-teal-700" aria-hidden="true" />
                    <span>Saved Scholarship</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4 w-4" aria-hidden="true" />
                    <span>Save Scholarship</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
              >
                {shareFeedback === 'copied' ? (
                  <>
                    <Check className="h-4 w-4 text-teal-700" aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8">
        <DisclaimerBanner
          tone="caution"
          className="mb-6"
          title="Demo Data Notice"
          message={scholarship.demoDataNotice}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Detailed Information Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Overview & Financial Benefits */}
            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-base font-bold text-slate-900">
                Overview &amp; Financial Benefits
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                {scholarship.description}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Financial Benefits
                  </p>
                  <p className="mt-1 text-sm font-semibold text-navy-900 leading-snug">
                    {scholarship.amountOrBenefits}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Key Application Dates
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-800 tabular-nums">
                    Opens: {formatDate(scholarship.applicationStartDate)}
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-slate-900 tabular-nums">
                    Deadline: {formatDate(scholarship.applicationDeadline)} ({deadlineNote})
                  </p>
                </div>
              </div>
            </section>

            {/* Structured Eligibility Criteria */}
            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-base font-bold text-slate-900">
                Eligibility Requirements
              </h2>

              <dl className="mt-4 divide-y divide-slate-100 text-sm">
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-slate-500">Eligible States</dt>
                  <dd className="text-slate-900 sm:col-span-2">
                    {scholarship.eligibleStates.join(', ')}
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-slate-500">Eligible Categories</dt>
                  <dd className="text-slate-900 sm:col-span-2">
                    {scholarship.eligibleCategories.join(', ')}
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-slate-500">Education Level</dt>
                  <dd className="text-slate-900 sm:col-span-2">
                    {scholarship.educationLevels.join(', ')}
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-slate-500">Course Requirements</dt>
                  <dd className="text-slate-900 sm:col-span-2">
                    {scholarship.eligibleCourses.join(', ')}
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-slate-500">
                    Annual Income Requirements
                  </dt>
                  <dd className="text-slate-900 sm:col-span-2 tabular-nums">
                    {scholarship.maxIncome !== null
                      ? `Annual family income up to ${formatINR(scholarship.maxIncome)}`
                      : 'No upper annual income limit listed (confirm on official notice)'}
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-slate-500">Eligible Study Years</dt>
                  <dd className="text-slate-900 sm:col-span-2">
                    {scholarship.eligibleStudyYears.join(', ')}
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-slate-500">Academic Requirements</dt>
                  <dd className="text-slate-900 sm:col-span-2 leading-relaxed">
                    {scholarship.academicRequirements}
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-slate-500">Other Conditions</dt>
                  <dd className="text-slate-900 sm:col-span-2">
                    <ul className="list-disc pl-4 space-y-1.5 leading-relaxed">
                      {scholarship.otherEligibilityConditions.map((cond, idx) => (
                        <li key={idx}>{cond}</li>
                      ))}
                      {scholarship.genderEligibility !== 'All' && (
                        <li>
                          Gender eligibility: {scholarship.genderEligibility} applicants
                        </li>
                      )}
                      {scholarship.disabilityRequired && (
                        <li>
                          Requires valid benchmark disability certificate (40% or above)
                        </li>
                      )}
                    </ul>
                  </dd>
                </div>
              </dl>
            </section>

            {/* Required Documents Checklist (when supported by sample data) */}
            {scholarship.requiredDocuments &&
              scholarship.requiredDocuments.length > 0 && (
                <section className="rounded-xl border border-slate-200 bg-white p-6">
                  <h2 className="text-base font-bold text-slate-900">
                    Typical Required Documents Checklist (Demo Reference)
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Do not upload these documents on ScholarFind. Keep them ready for
                    submission on the official scholarship portal.
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-slate-800">
                    {scholarship.requiredDocuments.map((doc, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckSquare
                          className="h-4 w-4 text-teal-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
          </div>

          {/* Right Action & Source Verification Sidebar */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="sticky top-24 space-y-5">
              {/* Official Application Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between gap-2">
                  <StatusText status={scholarship.applicationStatus} />
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {scholarship.academicYear}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-slate-600">
                  <Calendar className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">
                    Deadline: <strong>{formatDate(scholarship.applicationDeadline)}</strong>
                  </span>
                </div>

                <a
                  href={scholarship.officialApplicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-800 focus-visible:ring-offset-2"
                >
                  <span>Apply on Official Website</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                <p className="mt-2.5 text-xs text-amber-900 bg-amber-50 border border-amber-200/80 rounded-md px-3 py-2">
                  Demo link — not an official application link. Opens placeholder demo
                  destination in a new tab.
                </p>

                <div className="mt-5 border-t border-slate-100 pt-4 space-y-3 text-xs">
                  <div>
                    <p className="text-slate-500">Official Source Reference</p>
                    <a
                      href={scholarship.officialSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 font-medium text-navy-800 hover:underline break-all"
                    >
                      <span>View Source Notice (Demo link)</span>
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      Demo link — not an official application link.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                    <div>
                      <p className="text-slate-500">Last Verified</p>
                      <p className="mt-0.5 font-mono font-medium text-slate-800 tabular-nums">
                        {formatDate(scholarship.lastVerifiedDate)}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Record Status</p>
                      <p className="mt-0.5 font-medium text-slate-800">
                        {scholarship.verificationStatus}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Eligibility Prompt */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-sm font-bold text-slate-900">
                  Not sure if you qualify?
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Run our 4-step Eligibility Finder to see how this and other Assam
                  &amp; Central schemes compare against your profile.
                </p>
                <Link
                  to="/find-scholarships"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50"
                >
                  Check My Eligibility
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
