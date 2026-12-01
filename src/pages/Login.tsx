import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, GraduationCap } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Login() {
  const navigate = useNavigate();
  const { signInDemo } = useApp();

  const [mode, setMode] = useState<'login' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setError('');
    signInDemo(trimmedEmail);
    navigate('/dashboard');
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter your registered email address.');
      return;
    }
    setError('');
    setResetSent(true);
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

          {mode === 'login' ? (
            <>
              <h1 className="mt-5 font-display text-2xl font-bold text-slate-900">
                Sign in to your account
              </h1>
              <p className="mt-1.5 text-sm text-slate-600">
                Access your saved scholarships, eligibility profile, and upcoming
                deadlines.
              </p>

              <p className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
                Frontend prototype authentication — sign-in is simulated locally in
                your browser. Guest users can also browse and run eligibility matching
                without signing in.
              </p>

              <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4" noValidate>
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
                    htmlFor="login-email"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="login-password"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setError('');
                        setResetSent(false);
                        setMode('forgot');
                      }}
                      className="text-xs font-semibold text-teal-800 hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <input
                    id="login-password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter at least 6 characters"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/15"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                >
                  <span>Sign In</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              <div className="mt-6 border-t border-slate-100 pt-5 space-y-3 text-center text-sm">
                <p className="text-slate-600">
                  New to ScholarFind?{' '}
                  <Link
                    to="/register"
                    className="font-semibold text-navy-900 hover:underline"
                  >
                    Create an account
                  </Link>
                </p>
                <p className="text-xs text-slate-500">
                  Or{' '}
                  <Link
                    to="/find-scholarships"
                    className="font-semibold text-teal-800 hover:underline"
                  >
                    continue as a guest
                  </Link>{' '}
                  to check eligibility immediately.
                </p>
              </div>
            </>
          ) : (
            <>
              <h1 className="mt-5 font-display text-2xl font-bold text-slate-900">
                Reset your password
              </h1>
              <p className="mt-1.5 text-sm text-slate-600">
                Enter your email address to simulate a password recovery request in this
                demo.
              </p>

              {resetSent ? (
                <div className="mt-6 rounded-lg border border-teal-200 bg-teal-50 p-4 text-sm text-teal-950 flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-5 w-5 text-teal-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">Reset link simulated (Demo)</p>
                    <p className="mt-1 text-xs text-teal-900">
                      In a live production environment, a password reset link would be
                      sent to <strong>{email}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setMode('login');
                        setResetSent(false);
                      }}
                      className="mt-3 text-xs font-semibold text-navy-900 hover:underline"
                    >
                      Return to Sign In
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleForgotSubmit} className="mt-6 space-y-4" noValidate>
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
                      htmlFor="forgot-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="forgot-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="student@example.com"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-navy-800 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
                  >
                    Send Reset Link
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setMode('login');
                    }}
                    className="w-full text-center text-xs font-semibold text-slate-600 hover:text-navy-900"
                  >
                    Back to Sign In
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
