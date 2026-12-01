import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INDIAN_STATES } from '../utils/formatters';

export function Register() {
  const navigate = useNavigate();
  const { registerDemo } = useApp();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [domicileState, setDomicileState] = useState('Assam');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setError('');
    registerDemo(fullName, trimmedEmail, domicileState);
    navigate('/dashboard');
  };

  return (
    <div className="bg-slate-50/70 min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-navy-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-900 text-white">
              <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-bold">ScholarFind</span>
          </div>

          <h1 className="mt-5 font-display text-2xl font-bold text-slate-900">
            Create a student account
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Save scholarships, track upcoming deadlines, and revisit your eligibility
            profile anytime.
          </p>

          <p className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
            Demo account only — stored locally in your browser without sending personal
            data to a server.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="reg-name"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Full name
              </label>
              <input
                id="reg-name"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Ananya Das"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
              />
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Email address
              </label>
              <input
                id="reg-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@example.com"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
              />
            </div>

            <div>
              <label
                htmlFor="reg-state"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                State of domicile (optional)
              </label>
              <select
                id="reg-state"
                value={domicileState}
                onChange={(e) => setDomicileState(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-navy-800 focus:outline-none"
              >
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="reg-password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
              />
            </div>

            <div>
              <label
                htmlFor="reg-confirm-password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Confirm password
              </label>
              <input
                id="reg-confirm-password"
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            >
              <span>Create Account</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <div className="mt-6 border-t border-slate-100 pt-5 space-y-3 text-center text-sm">
            <p className="text-slate-600">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-semibold text-navy-900 hover:underline"
              >
                Sign in
              </Link>
            </p>
            <p className="text-xs text-slate-500">
              Want to explore first?{' '}
              <Link
                to="/scholarships"
                className="font-semibold text-teal-800 hover:underline"
              >
                Browse scholarships as guest
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
