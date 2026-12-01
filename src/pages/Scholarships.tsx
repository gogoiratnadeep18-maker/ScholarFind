import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  DEFAULT_SCHOLARSHIP_FILTERS,
  filterScholarships,
  sortScholarships,
} from '../services/scholarshipService';
import type {
  ScholarshipCategoryTag,
  ScholarshipFilters,
  ScholarshipSortOption,
} from '../types/scholarship';
import { FilterPanel } from '../components/scholarships/FilterPanel';
import { ScholarshipCard } from '../components/scholarships/ScholarshipCard';
import { EmptyState } from '../components/common/EmptyState';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { formatINR } from '../utils/formatters';

export function Scholarships() {
  const { publishedScholarships } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState<ScholarshipFilters>(() => ({
    ...DEFAULT_SCHOLARSHIP_FILTERS,
    search: searchParams.get('q') ?? '',
    state: searchParams.get('state') ?? '',
    categoryTag: (searchParams.get('tag') as ScholarshipCategoryTag) ?? '',
  }));

  const [sortBy, setSortBy] = useState<ScholarshipSortOption>('deadline_asc');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL tag/q changes if user navigates from Home category cards
  useEffect(() => {
    const tagParam = (searchParams.get('tag') as ScholarshipCategoryTag) ?? '';
    const stateParam = searchParams.get('state') ?? '';
    const queryParam = searchParams.get('q') ?? '';
    if (tagParam || stateParam || queryParam) {
      setFilters((prev) => ({
        ...prev,
        categoryTag: tagParam || prev.categoryTag,
        state: stateParam || prev.state,
        search: queryParam || prev.search,
      }));
    }
  }, [searchParams]);

  const updateFilters = (patch: Partial<ScholarshipFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const resetAllFilters = () => {
    setFilters(DEFAULT_SCHOLARSHIP_FILTERS);
    setSearchParams({}, { replace: true });
  };

  const activeChips = useMemo(() => {
    const chips: { key: string; label: string; onRemove: () => void }[] = [];
    if (filters.search.trim()) {
      chips.push({
        key: 'search',
        label: `Search: "${filters.search.trim()}"`,
        onRemove: () => updateFilters({ search: '' }),
      });
    }
    if (filters.status) {
      chips.push({
        key: 'status',
        label: `Status: ${filters.status}`,
        onRemove: () => updateFilters({ status: '' }),
      });
    }
    if (filters.state) {
      chips.push({
        key: 'state',
        label: `State: ${filters.state}`,
        onRemove: () => updateFilters({ state: '' }),
      });
    }
    if (filters.category) {
      chips.push({
        key: 'category',
        label: `Category: ${filters.category}`,
        onRemove: () => updateFilters({ category: '' }),
      });
    }
    if (filters.educationLevel) {
      chips.push({
        key: 'educationLevel',
        label: `Level: ${filters.educationLevel}`,
        onRemove: () => updateFilters({ educationLevel: '' }),
      });
    }
    if (filters.scholarshipType) {
      chips.push({
        key: 'scholarshipType',
        label: `Type: ${filters.scholarshipType}`,
        onRemove: () => updateFilters({ scholarshipType: '' }),
      });
    }
    if (filters.categoryTag) {
      chips.push({
        key: 'categoryTag',
        label: `Collection: ${filters.categoryTag}`,
        onRemove: () => {
          updateFilters({ categoryTag: '' });
          const next = new URLSearchParams(searchParams);
          next.delete('tag');
          setSearchParams(next, { replace: true });
        },
      });
    }
    if (filters.maxIncomeLimit !== null) {
      chips.push({
        key: 'maxIncomeLimit',
        label: `Income: ${formatINR(filters.maxIncomeLimit)}`,
        onRemove: () => updateFilters({ maxIncomeLimit: null }),
      });
    }
    if (filters.course) {
      chips.push({
        key: 'course',
        label: `Course: ${filters.course}`,
        onRemove: () => updateFilters({ course: '' }),
      });
    }
    if (filters.deadlineWindow) {
      const labels = {
        closing_30: 'Closing within 30 days',
        closing_60: 'Closing within 60 days',
        closing_90: 'Closing within 90 days',
      };
      chips.push({
        key: 'deadlineWindow',
        label: labels[filters.deadlineWindow],
        onRemove: () => updateFilters({ deadlineWindow: '' }),
      });
    }
    return chips;
  }, [filters, searchParams, setSearchParams]);

  const filteredAndSorted = useMemo(() => {
    const filtered = filterScholarships(publishedScholarships, filters);
    return sortScholarships(filtered, sortBy);
  }, [publishedScholarships, filters, sortBy]);

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-4rem)]">
      {/* Page Header */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-950">
                Browse Scholarships
              </h1>
              <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
                Search and filter central and Assam state schemes by eligibility,
                education level, family income, course stream, and deadline.
              </p>
            </div>
            <Link
              to="/find-scholarships"
              className="inline-flex items-center justify-center rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 whitespace-nowrap self-start md:self-auto"
            >
              Check Personal Eligibility
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <DisclaimerBanner
          className="mb-6"
          message="All scholarship figures, deadlines, and external links in this prototype are illustrative demo data. Verify final details on the respective official portal before applying."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop Filter Sidebar */}
          <aside
            aria-label="Scholarship filters"
            className="hidden lg:block lg:col-span-3"
          >
            <div className="sticky top-24 rounded-xl border border-slate-200 bg-white p-5">
              <FilterPanel
                filters={filters}
                onChange={updateFilters}
                onReset={resetAllFilters}
                hasActiveFilters={activeChips.length > 0}
              />
            </div>
          </aside>

          {/* Main Listing Column */}
          <div className="lg:col-span-9 min-w-0">
            {/* Search & Controls Toolbar */}
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <label htmlFor="scholarship-search" className="sr-only">
                    Search scholarships by name, provider, state, or course
                  </label>
                  <input
                    id="scholarship-search"
                    type="search"
                    value={filters.search}
                    onChange={(e) => updateFilters({ search: e.target.value })}
                    placeholder="Search by scheme name, provider, Assam, OBC, engineering..."
                    className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
                  />
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {/* Mobile Filter Drawer Trigger */}
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(true)}
                    className="inline-flex lg:hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                    <span>Filters</span>
                    {activeChips.length > 0 && (
                      <span className="font-mono text-xs font-semibold text-teal-800 tabular-nums">
                        ({activeChips.length})
                      </span>
                    )}
                  </button>

                  {/* Sort Dropdown */}
                  <label htmlFor="scholarship-sort" className="sr-only">
                    Sort scholarships
                  </label>
                  <select
                    id="scholarship-sort"
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(e.target.value as ScholarshipSortOption)
                    }
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
                  >
                    <option value="deadline_asc">Sort: Closing soon</option>
                    <option value="updated_desc">Sort: Recently verified</option>
                    <option value="amount_desc">Sort: Highest value</option>
                    <option value="name_asc">Sort: Name (A–Z)</option>
                  </select>

                  {/* Grid / List Toggle */}
                  <div
                    className="hidden sm:inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5"
                    role="group"
                    aria-label="Layout toggle"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      aria-label="Grid view"
                      aria-pressed={viewMode === 'grid'}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                        viewMode === 'grid'
                          ? 'bg-white text-navy-900 shadow-xs'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      aria-label="List view"
                      aria-pressed={viewMode === 'list'}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                        viewMode === 'list'
                          ? 'bg-white text-navy-900 shadow-xs'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <List className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Filter Chips + Result Count */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                <p className="text-xs text-slate-600" data-testid="scholarship-result-count">
                  Showing{' '}
                  <strong className="font-mono font-semibold text-slate-900 tabular-nums">
                    {filteredAndSorted.length}
                  </strong>{' '}
                  of{' '}
                  <span className="font-mono tabular-nums">
                    {publishedScholarships.length}
                  </span>{' '}
                  published scholarships
                </p>

                {activeChips.length > 0 && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="text-xs font-semibold text-teal-800 hover:text-teal-900 hover:underline"
                  >
                    Clear all filters
                  </button>
                )}
              </div>

              {activeChips.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {activeChips.map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={chip.onRemove}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100"
                    >
                      <span>{chip.label}</span>
                      <X className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Scholarship Listings */}
            <div className="mt-6">
              {filteredAndSorted.length === 0 ? (
                <EmptyState
                  title="No scholarships match your current filters"
                  description="Try widening your income ceiling, removing a course restriction, or clearing filters to explore all available Assam and central schemes."
                  action={
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
                    >
                      Clear all filters
                    </button>
                  }
                />
              ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {filteredAndSorted.map((scholarship) => (
                    <ScholarshipCard
                      key={scholarship.id}
                      scholarship={scholarship}
                      layout="grid"
                    />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredAndSorted.map((scholarship) => (
                    <ScholarshipCard
                      key={scholarship.id}
                      scholarship={scholarship}
                      layout="list"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter scholarships"
        >
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileFiltersOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full w-full max-w-sm flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-bold text-slate-900">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filter drawer"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <FilterPanel
                filters={filters}
                onChange={updateFilters}
                onReset={resetAllFilters}
                hasActiveFilters={activeChips.length > 0}
              />
            </div>

            <div className="border-t border-slate-200 p-4 flex items-center gap-3">
              <button
                type="button"
                onClick={resetAllFilters}
                className="flex-1 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Show {filteredAndSorted.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
