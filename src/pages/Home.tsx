import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Cpu,
  ExternalLink,
  HeartHandshake,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getPlatformSummaryMetrics } from '../services/scholarshipService';
import { ScholarshipCard } from '../components/scholarships/ScholarshipCard';
import { StatusText } from '../components/common/StatusText';
import type { ScholarshipCategoryTag } from '../types/scholarship';
import { formatDate } from '../utils/formatters';

const CATEGORY_CARDS: {
  tag: ScholarshipCategoryTag;
  description: string;
  icon: typeof Award;
}[] = [
  {
    tag: 'Merit-based',
    description: 'Academic excellence awards for high board & university performers.',
    icon: Award,
  },
  {
    tag: 'Need-based',
    description: 'Income-linked tuition and maintenance support for eligible households.',
    icon: Wallet,
  },
  {
    tag: 'SC/ST/OBC',
    description: 'Post-matric and welfare directorate schemes across Assam & India.',
    icon: Users,
  },
  {
    tag: 'Minority',
    description: 'Merit-cum-means and technical study assistance for notified minorities.',
    icon: BookOpen,
  },
  {
    tag: "Girls' scholarships",
    description: 'State and national stipends supporting female students in higher education.',
    icon: HeartHandshake,
  },
  {
    tag: 'Technical education',
    description: 'AICTE and STEM grants for engineering, diploma, and research tracks.',
    icon: Cpu,
  },
  {
    tag: 'State scholarships',
    description: 'Assam domicile schemes with scalable support for all Indian states.',
    icon: Building2,
  },
  {
    tag: 'Disability scholarships',
    description: 'Dedicated financial aid and assistive study allowances for PwD students.',
    icon: ShieldCheck,
  },
];

export function Home() {
  const { publishedScholarships } = useApp();
  const metrics = getPlatformSummaryMetrics(publishedScholarships);

  const featuredScholarships = publishedScholarships
    .filter((s) => s.featured)
    .slice(0, 6);

  const previewScholarships = publishedScholarships
    .filter((s) => s.applicationStatus === 'Open')
    .slice(0, 3);

  const categoryCounts = new Map<ScholarshipCategoryTag, number>();
  for (const s of publishedScholarships) {
    for (const tag of s.categoryTags) {
      categoryCounts.set(tag, (categoryCounts.get(tag) ?? 0) + 1);
    }
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
            {/* Hero Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wide text-teal-800">
                Assam &amp; Central Government Scholarship Discovery
              </p>

              <h1 className="mt-3 text-balance font-display text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold tracking-tight text-navy-950 leading-[1.12]">
                Find Scholarships That Match Your Future.
              </h1>

              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
                Discover scholarships you&apos;re eligible for, track important
                deadlines, and access official application portals — all in one
                place.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <Link
                  to="/find-scholarships"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-800 focus-visible:ring-offset-2"
                >
                  <span>Find My Scholarships</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/scholarships"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50 hover:border-slate-400 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-800 focus-visible:ring-offset-2"
                >
                  Explore Scholarships
                </Link>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-y-1.5 sm:gap-x-3 text-xs text-slate-500">
                <span>No account required</span>
                <span aria-hidden="true" className="hidden sm:inline text-slate-300">
                  ·
                </span>
                <span>No Aadhaar or bank details</span>
                <span aria-hidden="true" className="hidden sm:inline text-slate-300">
                  ·
                </span>
                <span>Direct official portal links</span>
              </div>
            </div>

            {/* Hero Interactive Dashboard Preview Column */}
            <div className="lg:col-span-6 flex items-stretch">
              <div className="w-full rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Eligibility Snapshot Preview (Demo)
                      </p>
                      <h2 className="mt-0.5 text-sm font-bold text-slate-900">
                        Assam · Undergraduate · Income ≤ ₹2,50,000
                      </h2>
                    </div>
                    <Link
                      to="/find-scholarships"
                      className="text-xs font-semibold text-teal-800 hover:text-teal-900 hover:underline whitespace-nowrap"
                    >
                      Customize profile →
                    </Link>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {previewScholarships.map((item) => (
                      <div key={item.id} className="py-4 first:pt-4 last:pb-2">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 text-[11px] text-slate-500">
                              <StatusText status={item.applicationStatus} />
                              <span aria-hidden="true">·</span>
                              <span className="truncate">{item.providerLevel}</span>
                            </div>
                            <Link
                              to={`/scholarships/${item.id}`}
                              className="mt-1 block text-sm font-semibold text-slate-900 hover:text-navy-800 leading-snug"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-1 text-xs text-slate-600">
                              {item.amountOrBenefits}
                            </p>
                          </div>

                          <div className="text-right shrink-0">
                            <p className="text-[11px] text-slate-400">Closes</p>
                            <p className="font-mono text-xs font-medium text-slate-800 tabular-nums">
                              {formatDate(item.applicationDeadline)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <span>
                    Indicative matching across{' '}
                    <strong className="font-mono font-semibold text-slate-800 tabular-nums">
                      {metrics.totalListed}
                    </strong>{' '}
                    demo schemes
                  </span>
                  <Link
                    to="/scholarships"
                    className="font-semibold text-navy-900 hover:underline whitespace-nowrap"
                  >
                    Browse full catalog
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Statistics Strip below Hero Split */}
          <div className="mt-12 rounded-xl border border-slate-200 bg-white px-6 py-5">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:divide-x lg:divide-slate-100">
              <div className="lg:pr-6">
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-navy-900 tabular-nums">
                  {metrics.totalListed}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Scholarships listed
                </p>
              </div>
              <div className="lg:px-6">
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-teal-800 tabular-nums">
                  {metrics.currentlyOpen}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Scholarships currently open
                </p>
              </div>
              <div className="lg:px-6">
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-navy-900 tabular-nums">
                  {metrics.categoriesCovered}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Categories covered
                </p>
              </div>
              <div className="lg:pl-6">
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-navy-900 tabular-nums">
                  12,400+
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Students helped (illustrative)
                </p>
              </div>
            </div>
            <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
              Illustrative demo statistics for prototype demonstration — not verified
              platform-wide totals.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-teal-800">How ScholarFind Works</p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-950 text-balance">
            Three straightforward steps from eligibility check to official portal
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 border-t border-slate-200 pt-8">
          <div>
            <p className="font-mono text-xs font-semibold text-teal-800 tabular-nums">
              01.
            </p>
            <h3 className="mt-2 text-lg font-bold text-slate-900">
              Tell us about yourself.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Share basic domicile, category, annual family income range, and
              current academic details in under two minutes — without uploading
              sensitive IDs or bank documents.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold text-teal-800 tabular-nums">
              02.
            </p>
            <h3 className="mt-2 text-lg font-bold text-slate-900">
              Discover scholarships matching your eligibility.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Review clear eligibility matches separated into likely eligible,
              possibly eligible, and conditions to confirm — along with exact
              reasons why each scheme matched.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold text-teal-800 tabular-nums">
              03.
            </p>
            <h3 className="mt-2 text-lg font-bold text-slate-900">
              Apply through the official website.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Bookmark relevant schemes, review required documents checklists, and
              continue directly to the scholarship provider&apos;s official portal
              before the deadline closes.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Scholarships Section */}
      <section className="border-y border-slate-200 bg-slate-50/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-teal-800">Featured Schemes</p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-950">
                Selected Assam &amp; Central Scholarships
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Sample scholarship listings highlighting active cycles, key benefits,
                and approaching closing dates.
              </p>
            </div>
            <Link
              to="/scholarships"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-teal-800 whitespace-nowrap"
            >
              <span>View all {metrics.totalListed} scholarships</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredScholarships.map((scholarship) => (
              <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-teal-800">Browse by Category</p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-950">
              Explore funding tracks by student need
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Select any category to open filtered listings in the scholarship catalog.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_CARDS.map((item) => {
            const Icon = item.icon;
            const count = categoryCounts.get(item.tag) ?? 0;
            return (
              <Link
                key={item.tag}
                to={`/scholarships?tag=${encodeURIComponent(item.tag)}`}
                className="group rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-800"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-5 w-5 text-navy-800 group-hover:text-teal-700 transition-colors"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {count} {count === 1 ? 'scheme' : 'schemes'}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-bold text-slate-900 group-hover:text-navy-900">
                  {item.tag}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Trust & Transparency Section */}
      <section className="border-t border-slate-200 bg-navy-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-teal-300 tracking-wide">
                Trust &amp; Transparency
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
                Discovery happens here. Applications always happen on official portals.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300 max-w-2xl">
                ScholarFind is designed solely to help students identify relevant
                central and state scholarships faster. We organize published criteria
                from official portals and direct you to the original provider&apos;s
                website to apply safely.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4.5 w-4.5 text-teal-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Every listing cites its source reference and displays the latest
                    verification date.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4.5 w-4.5 text-teal-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    We never collect Aadhaar numbers, bank account credentials, caste
                    certificates, or document uploads.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ExternalLink
                    className="h-4.5 w-4.5 text-teal-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Official portal links open cleanly in a new tab so you submit
                    applications directly to the administering authority.
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-white/15 bg-white/5 p-6">
                <h3 className="text-base font-bold text-white">
                  Ready to check your indicative matches?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Use the 4-step Eligibility Finder as a guest — no sign-up required —
                  and save relevant scholarships to revisit deadlines anytime.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/find-scholarships"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-500 whitespace-nowrap"
                  >
                    <span>Start Eligibility Finder</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/about"
                    className="inline-flex items-center justify-center rounded-lg border border-white/20 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10 whitespace-nowrap"
                  >
                    Read Verification Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
