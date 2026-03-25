import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await API.post("/auth/signup", form);
      setSuccess(true);
      setTimeout(() => navigate("/"), 1800);
    } catch (err) {
      setError(err.response?.data?.msg || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const strength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "#ef4444", "#f97316", "#eab308", "#22c55e"][strength];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .su-root {
          --ink: #0f0e0d;
          --paper: #faf8f5;
          --cream: #f2ede6;
          --accent: #c84b2f;
          --accent-pale: #fdf2ef;
          --muted: #9a9490;
          --border: #e0dbd3;
          --error: #b91c1c;
          --error-pale: #fef2f2;
          --success: #15803d;
          --success-pale: #f0fdf4;
          min-height: 100vh;
          background: var(--paper);
          font-family: 'DM Sans', sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        /* Background */
        .su-root::before {
          content: '';
          position: fixed;
          inset: 0;
          background:
            radial-gradient(ellipse 55% 45% at 90% 10%, rgba(200,75,47,0.07) 0%, transparent 60%),
            radial-gradient(ellipse 50% 55% at 10% 90%, rgba(232,130,58,0.06) 0%, transparent 60%);
          pointer-events: none;
        }

        /* Deco rings */
        .su-deco {
          position: fixed;
          border-radius: 50%;
          pointer-events: none;
        }
        .su-deco-1 {
          width: 360px; height: 360px;
          top: -140px; left: -90px;
          border: 1px solid rgba(200,75,47,0.1);
        }
        .su-deco-2 {
          width: 220px; height: 220px;
          top: -70px; left: -30px;
          border: 1px solid rgba(200,75,47,0.07);
        }
        .su-deco-3 {
          width: 300px; height: 300px;
          bottom: -110px; right: -70px;
          border: 1px solid rgba(200,75,47,0.08);
        }

        /* Card */
        .su-card {
          position: relative;
          z-index: 1;
          background: rgba(250,248,245,0.92);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border);
          border-radius: 24px;
          padding: 44px 40px 36px;
          width: 100%;
          max-width: 430px;
          margin: 16px;
          box-shadow:
            0 1px 0px rgba(255,255,255,0.8) inset,
            0 4px 24px rgba(15,14,13,0.08),
            0 1px 3px rgba(15,14,13,0.06);
        }

        .su-card::before {
          content: '';
          position: absolute;
          top: 0; left: 32px; right: 32px;
          height: 3px;
          background: linear-gradient(90deg, #e8823a, var(--accent));
          border-radius: 0 0 4px 4px;
        }

        /* Brand */
        .su-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 30px;
        }

        .su-logo {
          width: 36px; height: 36px;
          border-radius: 11px;
          background: linear-gradient(135deg, #c84b2f, #e8823a);
          display: flex; align-items: center; justify-content: center;
        }
        .su-logo svg { width: 17px; height: 17px; color: white; }

        .su-wordmark {
          font-family: 'Fraunces', serif;
          font-size: 18px; font-weight: 600;
          color: var(--ink); letter-spacing: -0.02em;
        }
        .su-wordmark span { color: var(--accent); }

        /* Heading */
        .su-heading {
          font-family: 'Fraunces', serif;
          font-size: 26px; font-weight: 600;
          color: var(--ink); letter-spacing: -0.03em;
          line-height: 1.1; margin-bottom: 6px;
        }
        .su-sub {
          font-size: 13.5px; font-weight: 300;
          color: var(--muted); margin-bottom: 26px; line-height: 1.5;
        }

        /* Alerts */
        .su-alert {
          display: flex; align-items: center; gap: 8px;
          border-radius: 10px; padding: 10px 13px;
          margin-bottom: 18px; font-size: 13px; font-weight: 400;
        }
        .su-alert svg { width: 15px; height: 15px; flex-shrink: 0; }
        .su-alert.error {
          background: var(--error-pale);
          border: 1px solid #fecaca;
          color: var(--error);
          animation: su-shake 0.35s ease;
        }
        .su-alert.success {
          background: var(--success-pale);
          border: 1px solid #bbf7d0;
          color: var(--success);
          animation: su-pop 0.3s ease;
        }

        @keyframes su-shake {
          0%,100% { transform: translateX(0); }
          20%      { transform: translateX(-5px); }
          60%      { transform: translateX(5px); }
        }
        @keyframes su-pop {
          from { transform: scale(0.97); opacity: 0; }
          to   { transform: scale(1);    opacity: 1; }
        }

        /* Field */
        .su-field { margin-bottom: 14px; }

        .su-label {
          display: block;
          font-size: 11.5px; font-weight: 500;
          color: var(--ink); letter-spacing: 0.06em;
          text-transform: uppercase; margin-bottom: 7px;
        }

        .su-input-wrap { position: relative; }

        .su-input-icon {
          position: absolute; left: 13px; top: 50%;
          transform: translateY(-50%);
          width: 16px; height: 16px;
          color: var(--muted); pointer-events: none;
        }

        .su-input {
          width: 100%;
          padding: 11px 42px 11px 38px;
          border: 1px solid var(--border);
          border-radius: 11px;
          background: var(--paper);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 300;
          color: var(--ink); outline: none;
          transition: border-color 0.16s, box-shadow 0.16s;
          caret-color: var(--accent);
        }
        .su-input:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(200,75,47,0.1);
        }
        .su-input::placeholder { color: #c5bfb8; }

        .su-eye {
          position: absolute; right: 12px; top: 50%;
          transform: translateY(-50%);
          background: none; border: none; cursor: pointer;
          color: var(--muted); display: flex; align-items: center;
          padding: 2px; transition: color 0.15s;
        }
        .su-eye:hover { color: var(--ink); }
        .su-eye svg { width: 15px; height: 15px; }

        /* Password strength */
        .su-strength {
          margin-top: 8px;
          display: flex; align-items: center; gap: 8px;
        }
        .su-strength-bars {
          display: flex; gap: 4px; flex: 1;
        }
        .su-strength-bar {
          flex: 1; height: 3px; border-radius: 3px;
          background: var(--border);
          transition: background 0.3s ease;
        }
        .su-strength-text {
          font-size: 11px; font-weight: 500;
          min-width: 36px; text-align: right;
          transition: color 0.3s;
        }

        /* Terms */
        .su-terms {
          font-size: 12px; font-weight: 300;
          color: var(--muted); margin-bottom: 20px;
          line-height: 1.6;
        }
        .su-terms a { color: var(--accent); text-decoration: none; }
        .su-terms a:hover { text-decoration: underline; }

        /* Button */
        .su-btn {
          width: 100%;
          padding: 12px; border-radius: 50px; border: none;
          background: var(--ink); color: var(--paper);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 500; letter-spacing: 0.02em;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: all 0.18s ease;
          margin-bottom: 20px;
        }
        .su-btn:hover:not(:disabled) {
          background: var(--accent);
          box-shadow: 0 4px 18px rgba(200,75,47,0.35);
          transform: translateY(-1px);
        }
        .su-btn:active:not(:disabled) { transform: translateY(0); }
        .su-btn:disabled { opacity: 0.6; cursor: wait; }

        .su-spinner {
          width: 15px; height: 15px;
          border: 2px solid rgba(250,248,245,0.4);
          border-top-color: var(--paper);
          border-radius: 50%;
          animation: su-spin 0.7s linear infinite;
        }
        @keyframes su-spin { to { transform: rotate(360deg); } }

        /* Divider */
        .su-divider {
          display: flex; align-items: center; gap: 12px;
          margin-bottom: 20px;
        }
        .su-divider-line { flex: 1; height: 1px; background: var(--border); }
        .su-divider span {
          font-size: 11px; color: var(--muted);
          letter-spacing: 0.04em; text-transform: uppercase;
        }

        /* Login link */
        .su-login {
          text-align: center;
          font-size: 13px; color: var(--muted); font-weight: 300;
        }
        .su-login button {
          background: none; border: none;
          color: var(--accent); font-family: 'DM Sans', sans-serif;
          font-size: 13px; font-weight: 500;
          cursor: pointer; padding: 0;
          transition: opacity 0.15s;
        }
        .su-login button:hover { opacity: 0.75; }

        /* Footer */
        .su-footer {
          text-align: center; margin-top: 28px;
          font-size: 11px; color: #c5bfb8; font-weight: 300;
        }

        /* Responsive */
        @media (max-width: 480px) {
          .su-card { padding: 36px 24px 28px; border-radius: 20px; }
          .su-heading { font-size: 22px; }
        }
      `}</style>

      <div className="su-root">
        <div className="su-deco su-deco-1" />
        <div className="su-deco su-deco-2" />
        <div className="su-deco su-deco-3" />

        <div className="su-card">

          {/* Brand */}
          <div className="su-brand">
            <div className="su-logo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <span className="su-wordmark">Social<span>.</span></span>
          </div>

          {/* Heading */}
          <h1 className="su-heading">Create your account.</h1>
          <p className="su-sub">Join the community. It only takes a minute.</p>

          {/* Alerts */}
          {error && (
            <div className="su-alert error">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}

          {success && (
            <div className="su-alert success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              Account created! Redirecting you to login…
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>

            {/* Username */}
            <div className="su-field">
              <label className="su-label">Username</label>
              <div className="su-input-wrap">
                <svg className="su-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <input
                  className="su-input"
                  type="text"
                  placeholder="yourname"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="su-field">
              <label className="su-label">Email</label>
              <div className="su-input-wrap">
                <svg className="su-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <input
                  className="su-input"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="su-field">
              <label className="su-label">Password</label>
              <div className="su-input-wrap">
                <svg className="su-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <input
                  className="su-input"
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
                <button type="button" className="su-eye" onClick={() => setShowPass(!showPass)}>
                  {showPass ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Strength meter */}
              {form.password && (
                <div className="su-strength">
                  <div className="su-strength-bars">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="su-strength-bar"
                        style={{ background: i <= strength ? strengthColor : undefined }}
                      />
                    ))}
                  </div>
                  <span className="su-strength-text" style={{ color: strengthColor }}>
                    {strengthLabel}
                  </span>
                </div>
              )}
            </div>

            {/* Terms */}
            <p className="su-terms">
              By signing up you agree to our{" "}
              <a href="#">Terms of Service</a> and{" "}
              <a href="#">Privacy Policy</a>.
            </p>

            {/* Submit */}
            <button className="su-btn" type="submit" disabled={loading || success}>
              {loading ? (
                <><span className="su-spinner" /> Creating account…</>
              ) : success ? (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Done!
                </>
              ) : (
                <>
                  Get Started
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </>
              )}
            </button>
          </form>

          <div className="su-divider">
            <div className="su-divider-line" />
            <span>or</span>
            <div className="su-divider-line" />
          </div>

          {/* Login link */}
          <div className="su-login">
            Already have an account?{" "}
            <button onClick={() => navigate("/")}>Sign in</button>
          </div>
        </div>

        <div className="su-footer">© 2025 Social. All rights reserved.</div>
      </div>
    </>
  );
}

export default Signup;