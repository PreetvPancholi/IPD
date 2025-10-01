import React, { useState } from 'react';
import './styles.css';

export default function Auth({ onAuthSuccess }: { onAuthSuccess: () => void }) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  function handleModeChange(newMode: 'login' | 'signup') {
    setMode(newMode);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) {
      alert('Please enter email and password.');
      return;
    }
    setLoading(true);
    try {
      // TODO: Integrate Firebase auth here
      console.log(`[Auth:${mode}]`, { email, password: password.replace(/./g, '•') });
      // Simulate async auth
      await new Promise((r) => setTimeout(r, 800));
      alert(`${mode === 'login' ? 'Logged in' : 'Account created'} (placeholder)`);
      onAuthSuccess();
    } catch (error) {
      alert('Authentication failed');
    } finally {
      setLoading(false);
    }
  }

  function handleGoogleSignIn() {
    alert('Google sign-in coming soon (placeholder)');
  }

  return (
    <main className="auth-root">
      <div className="background-glow" aria-hidden="true"></div>

      <header className="app-header" role="banner">
        <div className="logo-mark" aria-hidden="true"></div>
        <div className="app-name">TheraCompanion</div>
      </header>

      <section className="auth-card" aria-labelledby="authTitle">
        <div className="tab-toggle" role="tablist" aria-label="Authentication mode">
          <button
            id="tab-login"
            className={`tab ${mode === 'login' ? 'active' : ''}`}
            role="tab"
            aria-selected={mode === 'login'}
            onClick={() => handleModeChange('login')}
          >
            Login
          </button>
          <button
            id="tab-signup"
            className={`tab ${mode === 'signup' ? 'active' : ''}`}
            role="tab"
            aria-selected={mode === 'signup'}
            onClick={() => handleModeChange('signup')}
          >
            Sign-Up
          </button>
        </div>

        <h1 id="authTitle" className="auth-title">
          {mode === 'login' ? 'Welcome back' : 'Create your account'}
        </h1>
        <p className="auth-subtitle">
          {mode === 'login' ? 'Enter your details to continue' : 'Start your journey with us'}
        </p>

        <form id="authForm" className="auth-form" onSubmit={handleSubmit} noValidate>
          <label className="field">
            <span className="label">Email</span>
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
          </label>

          <label className="field">
            <span className="label">Password</span>
            <input
              id="password"
              type="password"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
          </label>

          <button id="submitBtn" type="submit" className="submit" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Sign-Up'}
          </button>

          <div className="or-divider" role="separator" aria-label="or">
            <span>or</span>
          </div>

          <button type="button" className="google-btn" id="googleBtn" onClick={handleGoogleSignIn} disabled={loading}>
            <span className="g-logo" aria-hidden="true">
              {/* Google G SVG */}
              <svg
                width="18"
                height="18"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.23 9.21 3.64l6.9-6.9C35.9 2.18 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l8.36 6.49C12.67 14.45 17.86 9.5 24 9.5z"
                />
                <path
                  fill="#4285F4"
                  d="M46.5 24.55c0-1.57-.14-3.08-.41-4.55H24v9.02h12.7c-.55 2.97-2.22 5.49-4.74 7.18l7.24 5.62C43.87 37.9 46.5 31.73 46.5 24.55z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.92 27.07A14.49 14.49 0 0 1 10.18 24c0-1.08.19-2.12.53-3.07l-8.36-6.49A24 24 0 0 0 0 24c0 3.92.94 7.61 2.6 10.88l8.32-7.81z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.91-5.83l-7.24-5.62c-2.02 1.38-4.62 2.2-8.67 2.2-6.14 0-11.34-4.95-13.08-11.41l-8.36 7.81C6.51 42.62 14.62 48 24 48z"
                />
              </svg>
            </span>
            <span className="g-text">Continue with Google</span>
          </button>
        </form>
      </section>

      <footer className="legal-note" role="contentinfo">
        <p>By continuing, you agree to the Terms and Privacy Policy.</p>
      </footer>
    </main>
  );
}
