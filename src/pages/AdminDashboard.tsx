import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AdminLayout } from '../components/navigation/AdminLayout';
import { StatusText } from '../components/common/StatusText';
import { formatDate } from '../utils/formatters';

export function AdminDashboard() {
  const { scholarships, verificationQueue, resetDemoState } = useApp();

  const totalCount = scholarships.length;
  const openCount = scholarships.filter(
    (s) => s.applicationStatus === 'Open'
  ).length;
  const expiredCount = scholarships.filter(
    (s) => s.applicationStatus === 'Closed'
  ).length;
  const pendingVerificationCount = verificationQueue.filter(
    (q) => q.status === 'Pending'
  ).length;

  const recentlyUpdated = [...scholarships]
    .sort((a, b) => b.lastVerifiedDate.localeCompare(a.lastVerifiedDate))
    .slice(0, 6);

  return (
    <AdminLayout
      title="Operations Overview"
      breadcrumb="Admin / Overview"
      actions={
        <button
          type="button"
          onClick={resetDemoState}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Demo Records</span>
        </button>
      }
    >
      <div className="space-y-6">
        {/* KPI Row */}
        <section
          aria-label="Catalog overview metrics"
          className="grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">
              Total Scholarship Records
            </p>
            <p className="mt-2 font-mono text-2xl font-bold text-navy-900 tabular-nums">
              {totalCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {scholarships.filter((s) => s.published).length} published
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">
              Open Scholarships
            </p>
            <p className="mt-2 font-mono text-2xl font-bold text-teal-800 tabular-nums">
              {openCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {scholarships.filter((s) => s.applicationStatus === 'Upcoming').length}{' '}
              upcoming
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">
              Expired / Closed
            </p>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-700 tabular-nums">
              {expiredCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">Awaiting next cycle</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">
              Pending Verification
            </p>
            <p className="mt-2 font-mono text-2xl font-bold text-amber-800 tabular-nums">
              {pendingVerificationCount}
            </p>
            <Link
              to="/admin/verification"
              className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:underline"
            >
              <span>Review queue</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Quick Actions Strip */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Scholarship Catalog Management
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Add new schemes, edit criteria, publish/unpublish records, or update
                application cycle statuses.
              </p>
            </div>
            <Link
              to="/admin/scholarships"
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800 whitespace-nowrap shrink-0"
            >
              <span>Manage Catalog</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Source Verification Queue
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Inspect proposed deadline and benefit updates side-by-side before
                approving changes into the catalog.
              </p>
            </div>
            <Link
              to="/admin/verification"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <span>Open Queue ({pendingVerificationCount})</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Recently Updated Records Table */}
        <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 className="text-sm font-bold text-slate-900">
              Recently Updated Records
            </h2>
            <Link
              to="/admin/scholarships"
              className="text-xs font-semibold text-navy-900 hover:underline"
            >
              View all records
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-5 py-3">Scholarship</th>
                  <th className="px-4 py-3">Coverage</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Visibility</th>
                  <th className="px-5 py-3 text-right">Last Verified</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {recentlyUpdated.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-slate-900 max-w-md truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate max-w-md">
                        {item.provider}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap">
                      {item.eligibleStates.includes('All India')
                        ? 'All India'
                        : item.eligibleStates.slice(0, 2).join(', ')}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <StatusText status={item.applicationStatus} />
                    </td>
                    <td className="px-4 py-3.5 text-xs whitespace-nowrap">
                      <span
                        className={
                          item.published
                            ? 'font-medium text-slate-800'
                            : 'text-slate-400'
                        }
                      >
                        {item.published ? 'Published' : 'Unpublished'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                      {formatDate(item.lastVerifiedDate)}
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
