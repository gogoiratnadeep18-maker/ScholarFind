import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Mission */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-base font-bold text-navy-900"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-navy-900 text-white">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display">ScholarFind</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              An independent scholarship discovery and eligibility platform helping
              students in Assam and across India identify relevant central and state
              schemes and navigate directly to official application portals.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Focused coverage: Assam &amp; Central Government schemes, structured for
              expansion across all Indian states.
            </p>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-slate-900">Platform</h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link to="/find-scholarships" className="hover:text-navy-900 transition-colors">
                  Eligibility Finder
                </Link>
              </li>
              <li>
                <Link to="/scholarships" className="hover:text-navy-900 transition-colors">
                  Browse Scholarships
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-navy-900 transition-colors">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-navy-900 transition-colors">
                  Admin Workspace (Demo)
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Information Links */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-slate-900">Information &amp; Policies</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-navy-900 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/about#contact" className="hover:text-navy-900 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/about#privacy" className="hover:text-navy-900 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/about#terms" className="hover:text-navy-900 transition-colors">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link to="/about#disclaimer" className="hover:text-navy-900 transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-navy-900 transition-colors">
                  Sign In / Register
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Official Scholarship Information Disclaimer */}
        <div className="mt-10 border-t border-slate-200 pt-6 space-y-3">
          <p className="text-xs leading-relaxed text-slate-600">
            <strong className="font-semibold text-slate-800">
              Official Scholarship Information Disclaimer:
            </strong>{' '}
            ScholarFind is an independent scholarship discovery tool and is not an
            official government portal or scholarship application processing agency.
            Students must submit applications directly on the respective scholarship
            provider&apos;s official website. Records displayed in this prototype are
            illustrative demo data and should be independently confirmed against
            official government or institutional notifications before applying.
          </p>
          <div className="flex flex-col gap-2 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} ScholarFind. All rights reserved.</span>
            <span>Prototype dataset — Demo links are not official application portals.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
