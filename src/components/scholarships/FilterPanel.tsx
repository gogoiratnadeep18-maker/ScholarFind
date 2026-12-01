import type {
  ApplicationStatus,
  EducationLevel,
  ScholarshipFilters,
  ScholarshipType,
  SocialCategory,
} from '../../types/scholarship';
import { COURSE_STREAMS } from '../../utils/formatters';

interface FilterPanelProps {
  filters: ScholarshipFilters;
  onChange: (next: Partial<ScholarshipFilters>) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

const STATUS_OPTIONS: ApplicationStatus[] = ['Open', 'Upcoming', 'Closed'];
const STATE_OPTIONS = [
  'Assam',
  'All India',
  'Other Indian States',
  'Arunachal Pradesh',
  'Maharashtra',
  'Karnataka',
  'Manipur',
  'Meghalaya',
  'Tripura',
];
const CATEGORY_OPTIONS: Exclude<SocialCategory, 'All Categories'>[] = [
  'General',
  'SC',
  'ST',
  'OBC',
  'EWS',
  'Minority',
];
const EDUCATION_OPTIONS: EducationLevel[] = [
  'School',
  'Undergraduate',
  'Postgraduate',
  'Diploma',
  'Doctoral',
];
const TYPE_OPTIONS: ScholarshipType[] = [
  'Merit-based',
  'Need-based',
  'Category-based',
  'Course-specific',
];
const INCOME_FILTER_OPTIONS = [
  { label: 'Any income limit', value: '' },
  { label: 'Accessible at ₹1,00,000 income', value: '100000' },
  { label: 'Accessible at ₹2,50,000 income', value: '250000' },
  { label: 'Accessible at ₹4,50,000 income', value: '450000' },
  { label: 'Accessible at ₹8,00,000 income', value: '800000' },
];
const DEADLINE_OPTIONS = [
  { label: 'Any deadline', value: '' },
  { label: 'Closing within 30 days', value: 'closing_30' },
  { label: 'Closing within 60 days', value: 'closing_60' },
  { label: 'Closing within 90 days', value: 'closing_90' },
] as const;

export function FilterPanel({
  filters,
  onChange,
  onReset,
  hasActiveFilters,
}: FilterPanelProps) {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-900">Filter Scholarships</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-semibold text-teal-800 hover:text-teal-900 hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      {/* 1. Application Status */}
      <fieldset>
        <legend className="text-xs font-semibold text-slate-700 mb-2">
          Application Status
        </legend>
        <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1">
          {STATUS_OPTIONS.map((status) => {
            const active = filters.status === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => onChange({ status: active ? '' : status })}
                aria-pressed={active}
                className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-white text-navy-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* 2. State */}
      <div>
        <label
          htmlFor="filter-state"
          className="block text-xs font-semibold text-slate-700 mb-1.5"
        >
          State / Coverage
        </label>
        <select
          id="filter-state"
          value={filters.state}
          onChange={(e) => onChange({ state: e.target.value })}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
        >
          <option value="">All States &amp; Central</option>
          {STATE_OPTIONS.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </div>

      {/* 3. Social Category */}
      <div>
        <label
          htmlFor="filter-category"
          className="block text-xs font-semibold text-slate-700 mb-1.5"
        >
          Category
        </label>
        <select
          id="filter-category"
          value={filters.category}
          onChange={(e) =>
            onChange({
              category: e.target.value as ScholarshipFilters['category'],
            })
          }
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
        >
          <option value="">All Categories</option>
          {CATEGORY_OPTIONS.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* 4. Education Level */}
      <div>
        <label
          htmlFor="filter-education"
          className="block text-xs font-semibold text-slate-700 mb-1.5"
        >
          Education Level
        </label>
        <select
          id="filter-education"
          value={filters.educationLevel}
          onChange={(e) =>
            onChange({
              educationLevel: e.target.value as ScholarshipFilters['educationLevel'],
            })
          }
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
        >
          <option value="">All Levels</option>
          {EDUCATION_OPTIONS.map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl}
            </option>
          ))}
        </select>
      </div>

      {/* 5. Scholarship Type */}
      <div>
        <label
          htmlFor="filter-type"
          className="block text-xs font-semibold text-slate-700 mb-1.5"
        >
          Scholarship Type
        </label>
        <select
          id="filter-type"
          value={filters.scholarshipType}
          onChange={(e) =>
            onChange({
              scholarshipType: e.target.value as ScholarshipFilters['scholarshipType'],
            })
          }
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
        >
          <option value="">All Types</option>
          {TYPE_OPTIONS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {/* 6. Income Limit */}
      <div>
        <label
          htmlFor="filter-income"
          className="block text-xs font-semibold text-slate-700 mb-1.5"
        >
          Annual Family Income
        </label>
        <select
          id="filter-income"
          value={filters.maxIncomeLimit ?? ''}
          onChange={(e) =>
            onChange({
              maxIncomeLimit: e.target.value ? Number(e.target.value) : null,
            })
          }
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
        >
          {INCOME_FILTER_OPTIONS.map((opt) => (
            <option key={opt.label} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* 7. Course or Stream */}
      <div>
        <label
          htmlFor="filter-course"
          className="block text-xs font-semibold text-slate-700 mb-1.5"
        >
          Course or Stream
        </label>
        <select
          id="filter-course"
          value={filters.course}
          onChange={(e) => onChange({ course: e.target.value })}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
        >
          <option value="">All Courses &amp; Streams</option>
          {COURSE_STREAMS.filter((c) => c !== 'General / Any Stream').map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>
      </div>

      {/* 8. Application Deadline */}
      <div>
        <label
          htmlFor="filter-deadline"
          className="block text-xs font-semibold text-slate-700 mb-1.5"
        >
          Application Deadline
        </label>
        <select
          id="filter-deadline"
          value={filters.deadlineWindow}
          onChange={(e) =>
            onChange({
              deadlineWindow: e.target.value as ScholarshipFilters['deadlineWindow'],
            })
          }
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
        >
          {DEADLINE_OPTIONS.map((opt) => (
            <option key={opt.label} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
