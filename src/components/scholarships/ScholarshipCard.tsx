import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, BookmarkCheck, Calendar, IndianRupee } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Scholarship } from '../../types/scholarship';
import { formatDate, formatDeadlineRelative, formatINR } from '../../utils/formatters';
import { StatusText } from '../common/StatusText';

interface ScholarshipCardProps {
  scholarship: Scholarship;
  layout?: 'grid' | 'list';
}

export function ScholarshipCard({
  scholarship,
  layout = 'grid',
}: ScholarshipCardProps) {
  const { isSaved, toggleSaveScholarship } = useApp();
  const saved = isSaved(scholarship.id);

  const statesSummary =
    scholarship.eligibleStates.includes('All India')
      ? 'All India'
      : scholarship.eligibleStates.length > 2
        ? `${scholarship.eligibleStates.slice(0, 2).join(', ')} +${scholarship.eligibleStates.length - 2}`
        : scholarship.eligibleStates.join(', ');

  const categorySummary = scholarship.eligibleCategories.includes('All Categories')
    ? 'All Categories'
    : scholarship.eligibleCategories.join(', ');

  const educationSummary =
    scholarship.educationLevels.length > 2
      ? `${scholarship.educationLevels.slice(0, 2).join(', ')} +${scholarship.educationLevels.length - 2}`
      : scholarship.educationLevels.join(', ');

  const incomeSummary =
    scholarship.maxIncome !== null
      ? `Income ≤ ${formatINR(scholarship.maxIncome)}`
      : 'No income ceiling';

  const deadlineNote = formatDeadlineRelative(
    scholarship.applicationDeadline,
    scholarship.applicationStatus
  );

  if (layout === 'list') {
    return (
      <article className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
              <StatusText status={scholarship.applicationStatus} />
              <span aria-hidden="true">·</span>
              <span>{scholarship.providerLevel}</span>
              <span aria-hidden="true">·</span>
              <span>{statesSummary}</span>
              <span aria-hidden="true">·</span>
              <span>{scholarship.scholarshipType}</span>
            </div>

            <h3 className="mt-2 text-base font-bold text-slate-900 leading-snug">
              <Link
                to={`/scholarships/${scholarship.id}`}
                className="hover:text-navy-800 transition-colors focus-visible:outline-none focus-visible:underline"
              >
                {scholarship.name}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-slate-600">{scholarship.provider}</p>

            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
              <span>{educationSummary}</span>
              <span aria-hidden="true" className="text-slate-300">/</span>
              <span>{categorySummary}</span>
              <span aria-hidden="true" className="text-slate-300">/</span>
              <span className="tabular-nums">{incomeSummary}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-100 pt-3 lg:w-72 lg:shrink-0 lg:border-t-0 lg:border-l lg:border-slate-100 lg:pt-0 lg:pl-5">
            <div className="space-y-1.5 text-xs">
              <div className="flex items-start gap-2 text-slate-800">
                <IndianRupee className="h-3.5 w-3.5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="font-medium leading-snug">{scholarship.amountOrBenefits}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  {formatDate(scholarship.applicationDeadline)} ({deadlineNote})
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <Link
                to={`/scholarships/${scholarship.id}`}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-800 whitespace-nowrap"
              >
                <span>View Details</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => toggleSaveScholarship(scholarship.id)}
                aria-label={
                  saved
                    ? `Remove ${scholarship.name} from saved scholarships`
                    : `Save ${scholarship.name}`
                }
                aria-pressed={saved}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors shrink-0 ${
                  saved
                    ? 'border-teal-200 bg-teal-50 text-teal-800 hover:bg-teal-100'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-navy-900'
                }`}
              >
                {saved ? (
                  <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300">
      {/* Quiet unboxed kicker + Save button */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
          <StatusText status={scholarship.applicationStatus} />
          <span aria-hidden="true">·</span>
          <span>{statesSummary}</span>
        </div>

        <button
          type="button"
          onClick={() => toggleSaveScholarship(scholarship.id)}
          aria-label={
            saved
              ? `Remove ${scholarship.name} from saved scholarships`
              : `Save ${scholarship.name}`
          }
          aria-pressed={saved}
          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors shrink-0 ${
            saved
              ? 'border-teal-200 bg-teal-50 text-teal-800 hover:bg-teal-100'
              : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-navy-900'
          }`}
        >
          {saved ? (
            <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Bookmark className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Title & Provider */}
      <h3 className="mt-3 text-base font-bold text-slate-900 leading-snug">
        <Link
          to={`/scholarships/${scholarship.id}`}
          className="hover:text-navy-800 transition-colors focus-visible:outline-none focus-visible:underline"
        >
          {scholarship.name}
        </Link>
      </h3>
      <p className="mt-1 text-xs font-medium text-slate-500">{scholarship.provider}</p>

      {/* Benefits & Deadline */}
      <dl className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 text-xs flex-1">
        <div>
          <dt className="text-slate-500">Estimated Benefit</dt>
          <dd className="mt-0.5 font-semibold text-slate-900 leading-snug">
            {scholarship.amountOrBenefits}
          </dd>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div>
            <dt className="text-slate-500">Education Level</dt>
            <dd className="mt-0.5 font-medium text-slate-800">{educationSummary}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Eligibility</dt>
            <dd className="mt-0.5 font-medium text-slate-800">{categorySummary}</dd>
          </div>
        </div>
      </dl>

      {/* Footer row */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div className="min-w-0">
          <p className="text-[11px] text-slate-500">Deadline</p>
          <p className="font-mono text-xs font-medium text-slate-800 tabular-nums truncate">
            {formatDate(scholarship.applicationDeadline)}
          </p>
        </div>

        <Link
          to={`/scholarships/${scholarship.id}`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-white whitespace-nowrap shrink-0"
        >
          <span>View Details</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
