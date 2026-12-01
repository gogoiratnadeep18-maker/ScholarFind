import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, ShieldCheck } from 'lucide-react';

export function About() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError('Please fill in your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-white">
      <div className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-teal-800">About ScholarFind</p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy-950 text-balance">
            Built to make scholarship discovery clear, transparent, and private
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            ScholarFind helps students in Assam and across India identify open
            government and institutional scholarships based on structured academic
            and financial criteria — without acting as an intermediary portal.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
        {/* Coverage & Verification Approach */}
        <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Focused on Assam &amp; Central Schemes, Ready for All India
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Many eligible students miss state directorate and central ministry
              deadlines because eligibility rules are scattered across PDF circulars
              and separate portals. ScholarFind organizes Assam post-matric, merit,
              girls&apos; education, and North East regional schemes alongside
              national programs, using a multi-state schema built to scale across
              every Indian state.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Why We Direct You to Official Portals
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Student financial aid applications require verified government
              documents and direct bank transfer checks. To keep student data safe
              and avoid duplicate submissions, ScholarFind never accepts applications
              or uploads. We help you discover and shortlist schemes, then send you
              straight to the official administering website.
            </p>
          </div>
        </section>

        {/* Privacy Policy */}
        <section id="privacy" className="border-t border-slate-200 pt-10 scroll-mt-24">
          <div className="flex items-center gap-2 text-teal-800">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            <h2 className="text-xl font-bold text-slate-900">Privacy Policy</h2>
          </div>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 max-w-3xl">
            <p>
              ScholarFind collects only minimal eligibility attributes (such as state
              of domicile, broad category, income range, and academic stream) to
              match relevant schemes.
            </p>
            <p>
              We do not ask for or store Aadhaar numbers, PAN details, bank account
              numbers, caste certificates, income certificates, or document uploads.
              In this frontend prototype, your saved scholarships, eligibility
              profile, and demo login session are stored locally in your browser&apos;s{' '}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                localStorage
              </code>{' '}
              and are never transmitted to an external server.
            </p>
          </div>
        </section>

        {/* Terms & Conditions */}
        <section id="terms" className="border-t border-slate-200 pt-10 scroll-mt-24">
          <h2 className="text-xl font-bold text-slate-900">Terms and Conditions</h2>
          <ul className="mt-4 list-disc pl-5 space-y-2 text-sm leading-relaxed text-slate-600 max-w-3xl">
            <li>
              ScholarFind provides informational discovery and indicative eligibility
              matching only; final selection rests solely with the scholarship
              provider.
            </li>
            <li>
              Users are responsible for reviewing the latest official circular,
              cutoffs, and deadlines on the administering authority&apos;s website.
            </li>
            <li>
              Demo prototype links are clearly marked as placeholder links and must
              not be treated as live government application endpoints.
            </li>
          </ul>
        </section>

        {/* Official Disclaimer */}
        <section id="disclaimer" className="border-t border-slate-200 pt-10 scroll-mt-24">
          <h2 className="text-xl font-bold text-slate-900">
            Official Scholarship Information Disclaimer
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 max-w-3xl">
            Eligibility results are indicative and based on published scholarship
            criteria. Final eligibility is determined by the scholarship provider.
            ScholarFind is not affiliated with the National Scholarship Portal (NSP),
            the Government of Assam, UGC, AICTE, or any ministry. All scholarship
            records in this version are structured demo entries illustrating how the
            production platform operates.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/find-scholarships"
              className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
            >
              Try Eligibility Finder
            </Link>
            <Link
              to="/admin"
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              View Admin Verification Workflow
            </Link>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="border-t border-slate-200 pt-10 scroll-mt-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2 text-navy-900">
                <Mail className="h-5 w-5" aria-hidden="true" />
                <h2 className="text-xl font-bold text-slate-900">Contact &amp; Feedback</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Spotted an outdated deadline, missing Assam or central scheme, or
                portal change? Send a note to our catalog verification team (demo
                contact form).
              </p>
            </div>

            <div className="md:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6">
                {submitted ? (
                  <div className="flex items-start gap-3 text-sm text-teal-900">
                    <CheckCircle2
                      className="h-5 w-5 text-teal-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">Message recorded (Demo)</p>
                      <p className="mt-1 text-slate-600">
                        Thank you for your feedback. In this frontend prototype, no
                        email is sent externally.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-3 text-xs font-semibold text-navy-900 hover:underline"
                      >
                        Send another message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
                    {formError && (
                      <div
                        role="alert"
                        className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-800"
                      >
                        {formError}
                      </div>
                    )}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-navy-800 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="student@example.com"
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-navy-800 focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Message or Scheme Suggestion
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share scheme name, state, or correction details..."
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-navy-800 focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
                    >
                      Submit Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
