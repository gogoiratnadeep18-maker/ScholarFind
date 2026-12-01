import { useState } from 'react';
import { Check, ExternalLink, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AdminLayout } from '../components/navigation/AdminLayout';
import { EmptyState } from '../components/common/EmptyState';
import { formatDate } from '../utils/formatters';

export function AdminVerification() {
  const {
    verificationQueue,
    approveVerificationItem,
    rejectVerificationItem,
  } = useApp();

  const [notesById, setNotesById] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState('');

  const pendingItems = verificationQueue.filter((q) => q.status === 'Pending');
  const historyItems = verificationQueue.filter((q) => q.status !== 'Pending');

  const handleApprove = (id: string, name: string) => {
    approveVerificationItem(id, notesById[id]);
    setFeedback(`Approved update for "${name}" and applied change to catalog.`);
  };

  const handleReject = (id: string, name: string) => {
    rejectVerificationItem(id, notesById[id]);
    setFeedback(`Rejected proposed update for "${name}".`);
  };

  return (
    <AdminLayout
      title="Verification Queue"
      breadcrumb="Admin / Verification"
      actions={
        <span className="font-mono text-xs font-semibold text-amber-800 tabular-nums">
          {pendingItems.length} pending
        </span>
      }
    >
      <div className="space-y-8">
        {feedback && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-xs font-medium text-teal-950"
          >
            <span>{feedback}</span>
            <button
              type="button"
              onClick={() => setFeedback('')}
              className="font-semibold text-teal-800 hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Pending Updates */}
        <section>
          <div className="mb-4">
            <h2 className="text-base font-bold text-slate-900">
              Pending Scholarship Updates
            </h2>
            <p className="text-xs text-slate-600">
              Compare previous values against proposed changes sourced from portal
              notices before publishing updates.
            </p>
          </div>

          {pendingItems.length === 0 ? (
            <EmptyState
              title="All verification items reviewed"
              description="There are no pending scholarship updates in the queue right now."
            />
          ) : (
            <div className="space-y-4">
              {pendingItems.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold text-amber-800">
                        Pending Review · {item.fieldLabel}
                      </p>
                      <h3 className="mt-1 text-base font-bold text-slate-900">
                        {item.scholarshipName}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        Source: <strong className="text-slate-700">{item.sourceName}</strong>{' '}
                        · Submitted{' '}
                        <span className="font-mono tabular-nums">
                          {formatDate(item.submittedAt)}
                        </span>
                      </p>
                    </div>

                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>Inspect Source (Demo link)</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Previous vs Proposed Comparison */}
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border-y border-slate-200 text-sm">
                    <div className="bg-slate-50/70 px-4 py-3.5">
                      <p className="text-xs font-semibold text-slate-500">
                        Previous Value
                      </p>
                      <p className="mt-1 font-mono text-xs sm:text-sm text-slate-700">
                        {item.previousValue}
                      </p>
                    </div>

                    <div className="bg-teal-50/50 px-4 py-3.5">
                      <p className="text-xs font-semibold text-teal-800">
                        Proposed Value
                      </p>
                      <p className="mt-1 font-mono text-xs sm:text-sm font-semibold text-teal-950">
                        {item.proposedValue}
                      </p>
                    </div>
                  </div>

                  {/* Reviewer Note + Approve / Reject */}
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex-1">
                      <label htmlFor={`note-${item.id}`} className="sr-only">
                        Reviewer note for {item.scholarshipName}
                      </label>
                      <input
                        id={`note-${item.id}`}
                        type="text"
                        value={notesById[item.id] ?? ''}
                        onChange={(e) =>
                          setNotesById((prev) => ({
                            ...prev,
                            [item.id]: e.target.value,
                          }))
                        }
                        placeholder="Optional verification note..."
                        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:border-navy-800 focus:outline-none"
                      />
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleReject(item.id, item.scholarshipName)}
                        aria-label={`Reject update for ${item.scholarshipName}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-red-50 hover:border-red-200 hover:text-red-800 whitespace-nowrap"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reject</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleApprove(item.id, item.scholarshipName)}
                        aria-label={`Approve update for ${item.scholarshipName}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Approve &amp; Apply</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Verification History */}
        <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="text-sm font-bold text-slate-900">
              Verification History
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-5 py-3">Scholarship &amp; Field</th>
                  <th className="px-4 py-3">Proposed Value</th>
                  <th className="px-4 py-3">Decision</th>
                  <th className="px-4 py-3">Note</th>
                  <th className="px-5 py-3 text-right">Reviewed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {historyItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-900">
                        {item.scholarshipName}
                      </p>
                      <p className="text-slate-500">{item.fieldLabel}</p>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-slate-700">
                      {item.proposedValue}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap font-semibold">
                      <span
                        className={
                          item.status === 'Approved'
                            ? 'text-teal-800'
                            : 'text-red-700'
                        }
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 max-w-xs">
                      {item.reviewerNote || '—'}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-slate-600 tabular-nums whitespace-nowrap">
                      {item.reviewedAt ? formatDate(item.reviewedAt) : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}
