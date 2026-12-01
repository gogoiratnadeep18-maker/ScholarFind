import { useMemo, useState } from 'react';
import { Eye, EyeOff, Pencil, Plus, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ApplicationStatus, Scholarship } from '../types/scholarship';
import { AdminLayout } from '../components/navigation/AdminLayout';
import { ScholarshipFormModal } from '../components/admin/ScholarshipFormModal';
import { EmptyState } from '../components/common/EmptyState';
import { formatDate } from '../utils/formatters';

export function AdminScholarships() {
  const {
    scholarships,
    addScholarship,
    updateScholarship,
    togglePublishScholarship,
    updateScholarshipStatus,
  } = useApp();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | ''>('');
  const [publishFilter, setPublishFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<Scholarship | null>(null);
  const [feedbackBanner, setFeedbackBanner] = useState('');

  const filteredRecords = useMemo(() => {
    const q = search.trim().toLowerCase();
    return scholarships.filter((item) => {
      if (statusFilter && item.applicationStatus !== statusFilter) return false;
      if (publishFilter === 'published' && !item.published) return false;
      if (publishFilter === 'draft' && item.published) return false;
      if (q) {
        const hay = `${item.name} ${item.provider} ${item.eligibleStates.join(' ')} ${item.scholarshipType}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [scholarships, search, statusFilter, publishFilter]);

  const openAddModal = () => {
    setEditingRecord(null);
    setModalOpen(true);
  };

  const openEditModal = (record: Scholarship) => {
    setEditingRecord(record);
    setModalOpen(true);
  };

  const handleSave = (record: Scholarship) => {
    if (editingRecord) {
      updateScholarship(editingRecord.id, record);
      setFeedbackBanner(`Updated "${record.name}" in local catalog state.`);
    } else {
      addScholarship(record);
      setFeedbackBanner(`Added "${record.name}" to local catalog state.`);
    }
    setModalOpen(false);
    setEditingRecord(null);
  };

  return (
    <AdminLayout
      title="Scholarship Management"
      breadcrumb="Admin / Scholarships"
      actions={
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 whitespace-nowrap"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Scholarship</span>
        </button>
      }
    >
      <div className="space-y-5">
        {feedbackBanner && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-xs font-medium text-teal-950"
          >
            <span>{feedbackBanner}</span>
            <button
              type="button"
              onClick={() => setFeedbackBanner('')}
              className="font-semibold text-teal-800 hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="admin-scholarship-search" className="sr-only">
              Search scholarship records
            </label>
            <input
              id="admin-scholarship-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, provider, state, or type..."
              className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-navy-800 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <label htmlFor="admin-status-filter" className="sr-only">
              Filter by status
            </label>
            <select
              id="admin-status-filter"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as ApplicationStatus | '')
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-navy-800 focus:outline-none"
            >
              <option value="">All Statuses</option>
              <option value="Open">Open</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Closed">Closed</option>
            </select>

            <label htmlFor="admin-publish-filter" className="sr-only">
              Filter by publish state
            </label>
            <select
              id="admin-publish-filter"
              value={publishFilter}
              onChange={(e) =>
                setPublishFilter(
                  e.target.value as 'all' | 'published' | 'draft'
                )
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-navy-800 focus:outline-none"
            >
              <option value="all">All Visibility</option>
              <option value="published">Published Only</option>
              <option value="draft">Unpublished Only</option>
            </select>
          </div>
        </div>

        {/* Records Table */}
        {filteredRecords.length === 0 ? (
          <EmptyState
            title="No scholarship records found"
            description="Adjust your search or status filter, or create a new demo scholarship entry."
            action={
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setStatusFilter('');
                  setPublishFilter('all');
                }}
                className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Reset Filters
              </button>
            }
          />
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="border-b border-slate-100 px-5 py-3 text-xs text-slate-500">
              Showing{' '}
              <strong className="font-mono font-semibold text-slate-900 tabular-nums">
                {filteredRecords.length}
              </strong>{' '}
              of{' '}
              <span className="font-mono tabular-nums">
                {scholarships.length}
              </span>{' '}
              records
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <th className="px-5 py-3">Scholarship &amp; Provider</th>
                    <th className="px-4 py-3">Coverage</th>
                    <th className="px-4 py-3">Deadline</th>
                    <th className="px-4 py-3">Application Status</th>
                    <th className="px-4 py-3">Visibility</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredRecords.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/60">
                      <td className="px-5 py-3.5 max-w-sm">
                        <p className="font-semibold text-slate-900 leading-snug">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 truncate">
                          {item.provider}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap">
                        {item.eligibleStates.includes('All India')
                          ? 'All India'
                          : item.eligibleStates.slice(0, 2).join(', ')}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                        {formatDate(item.applicationDeadline)}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <label htmlFor={`status-${item.id}`} className="sr-only">
                          Application status for {item.name}
                        </label>
                        <select
                          id={`status-${item.id}`}
                          value={item.applicationStatus}
                          onChange={(e) =>
                            updateScholarshipStatus(
                              item.id,
                              e.target.value as ApplicationStatus
                            )
                          }
                          className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-navy-800 focus:outline-none"
                        >
                          <option value="Open">Open</option>
                          <option value="Upcoming">Upcoming</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => togglePublishScholarship(item.id)}
                          aria-label={
                            item.published
                              ? `Unpublish ${item.name}`
                              : `Publish ${item.name}`
                          }
                          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                            item.published
                              ? 'border-teal-200 bg-teal-50 text-teal-900 hover:bg-teal-100'
                              : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {item.published ? (
                            <>
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Published</span>
                            </>
                          ) : (
                            <>
                              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Unpublished</span>
                            </>
                          )}
                        </button>
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          aria-label={`Edit ${item.name}`}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Edit</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <ScholarshipFormModal
        isOpen={modalOpen}
        initialScholarship={editingRecord}
        onClose={() => {
          setModalOpen(false);
          setEditingRecord(null);
        }}
        onSave={handleSave}
      />
    </AdminLayout>
  );
}
