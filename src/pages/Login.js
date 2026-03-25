import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/feed");
    } catch (err) {
      setError(err.response?.data?.msg || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .login-root {
          --ink: #0f0e0d;
          --paper: #faf8f5;
          --cream: #f2ede6;
          --accent: #c84b2f;
          --accent-pale: #fdf2ef;
          --muted: #9a9490;
          --border: #e0dbd3;
          --error: #b91c1c;
          --error-pale: #fef2f2;
          min-height: 100vh;
          background: var(--paper);
          font-family: 'DM Sans', sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        /* Background blobs */
        .login-root::before {
          content: '';
          position: fixed;
          inset: 0;
          background:
            radial-gradient(ellipse 60% 50% at 10% 10%, rgba(200,75,47,0.07) 0%, transparent 60%),
            radial-gradient(ellipse 50% 60% at 90% 90%, rgba(232,130,58,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 40% 40% at 50% 50%, rgba(242,237,230,0.8) 0%, transparent 70%);
          pointer-events: none;
        }

        /* Decorative circles */
        .login-deco {
          position: fixed;
          border-radius: 50%;
          pointer-events: none;
        }

        .login-deco-1 {
          width: 320px; height: 320px;
          top: -120px; right: -80px;
          border: 1px solid rgba(200,75,47,0.12);
        }

        .login-deco-2 {
          width: 200px; height: 200px;
          top: -60px; right: -20px;
          border: 1px solid rgba(200,75,47,0.08);
        }

        .login-deco-3 {
          width: 280px; height: 280px;
          bottom: -100px; left: -80px;
          border: 1px solid rgba(200,75,47,0.08);
        }

        /* Card */
        .login-card {
          position: relative;
          z-index: 1;
          background: rgba(250,248,245,0.9);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border);
          border-radius: 24px;
          padding: 44px 40px 36px;
          width: 100%;
          max-width: 420px;
          margin: 16px;
          box-shadow:
            0 1px 0px rgba(255,255,255,0.8) inset,
            0 4px 24px rgba(15,14,13,0.08),
            0 1px 3px rgba(15,14,13,0.06);
        }

        /* Top accent bar */
        .login-card::before {
          content: '';
          position: absolute;
          top: 0; left: 32px; right: 32px;
          height: 3px;
          background: linear-gradient(90deg, var(--accent), #e8823a);
          border-radius: 0 0 4px 4px;
        }

        /* Brand */
        .login-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 32px;
        }

        .login-logo {
          width: 36px; height: 36px;
          border-radius: 11px;
          background: linear-gradient(135deg, #c84b2f, #e8823a);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-logo svg { width: 17px; height: 17px; color: white; }

        .login-wordmark {
          font-family: 'Fraunces', serif;
          font-size: 18px;
          font-weight: 600;
          color: var(--ink);
          letter-spacing: -0.02em;
        }

        .login-wordmark span { color: var(--accent); }

        /* Heading */
        .login-heading {
          font-family: 'Fraunces', serif;
          font-size: 28px;
          font-weight: 600;
          color: var(--ink);
          letter-spacing: -0.03em;
          line-height: 1.1;
          margin-bottom: 6px;
        }

        .login-sub {
          font-size: 13.5px;
          font-weight: 300;
          color: var(--muted);
          margin-bottom: 28px;
          line-height: 1.5;
        }

        /* Error banner */
        .login-error {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--error-pale);
          border: 1px solid #fecaca;
          border-radius: 10px;
          padding: 10px 13px;
          margin-bottom: 18px;
          font-size: 13px;
          color: var(--error);
          font-weight: 400;
          animation: login-shake 0.35s ease;
        }

        .login-error svg { width: 15px; height: 15px; flex-shrink: 0; }

        @keyframes login-shake {
          0%, 100% { transform: translateX(0); }
          20%       { transform: translateX(-5px); }
          60%       { transform: translateX(5px); }
        }

        /* Field group */
        .login-field {
          margin-bottom: 14px;
        }

        .login-label {
          display: block;
          font-size: 11.5px;
          font-weight: 500;
          color: var(--ink);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 7px;
        }

        .login-input-wrap {
          position: relative;
        }

        .login-input-icon {
          position: absolute;
          left: 13px;
          top: 50%;
          transform: translateY(-50%);
          width: 16px; height: 16px;
          color: var(--muted);
          pointer-events: none;
        }

        .login-input {
          width: 100%;
          padding: 11px 42px 11px 38px;
          border: 1px solid var(--border);
          border-radius: 11px;
          background: var(--paper);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 300;
          color: var(--ink);
          outline: none;
          transition: border-color 0.16s, box-shadow 0.16s;
          caret-color: var(--accent);
        }

        .login-input:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(200,75,47,0.1);
        }

        .login-input::placeholder { color: #c5bfb8; }

        .login-eye {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: var(--muted);
          display: flex;
          align-items: center;
          padding: 2px;
          transition: color 0.15s;
        }

        .login-eye:hover { color: var(--ink); }
        .login-eye svg { width: 15px; height: 15px; }

        /* Forgot */
        .login-forgot {
          display: flex;
          justify-content: flex-end;
          margin-top: -6px;
          margin-bottom: 22px;
        }

        .login-forgot a {
          font-size: 12px;
          color: var(--muted);
          text-decoration: none;
          transition: color 0.15s;
        }

        .login-forgot a:hover { color: var(--accent); }

        /* Submit button */
        .login-btn {
          width: 100%;
          padding: 12px;
          border-radius: 50px;
          border: none;
          background: var(--ink);
          color: var(--paper);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: 0.02em;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.18s ease;
          margin-bottom: 20px;
        }

        .login-btn:hover:not(:disabled) {
          background: var(--accent);
          box-shadow: 0 4px 18px rgba(200,75,47,0.35);
          transform: translateY(-1px);
        }

        .login-btn:active:not(:disabled) { transform: translateY(0); }

        .login-btn:disabled {
          opacity: 0.6;
          cursor: wait;
        }

        .login-spinner {
          width: 15px; height: 15px;
          border: 2px solid rgba(250,248,245,0.4);
          border-top-color: var(--paper);
          border-radius: 50%;
          animation: login-spin 0.7s linear infinite;
        }

        @keyframes login-spin { to { transform: rotate(360deg); } }

        /* Divider */
        .login-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
        }

        .login-divider-line {
          flex: 1;
          height: 1px;
          background: var(--border);
        }

        .login-divider span {
          font-size: 11px;
          color: var(--muted);
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        /* Signup link */
        .login-signup {
          text-align: center;
          font-size: 13px;
          color: var(--muted);
          font-weight: 300;
        }

        .login-signup button {
          background: none;
          border: none;
          color: var(--accent);
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          padding: 0;
          transition: opacity 0.15s;
        }

        .login-signup button:hover { opacity: 0.75; }

        /* Footer */
        .login-footer {
          text-align: center;
          margin-top: 28px;
          font-size: 11px;
          color: #c5bfb8;
          font-weight: 300;
        }
      `}</style>

      <div className="login-root">
        {/* Decorative rings */}
        <div className="login-deco login-deco-1" />
        <div className="login-deco login-deco-2" />
        <div className="login-deco login-deco-3" />

        <div className="login-card">

          {/* Brand */}
          <div className="login-brand">
            <div className="login-logo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <span className="login-wordmark">Social<span>.</span></span>
          </div>

          {/* Heading */}
          <h1 className="login-heading">Welcome back.</h1>
          <p className="login-sub">Sign in to continue to your feed.</p>

          {/* Error */}
          {error && (
            <div className="login-error">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div className="login-field">
              <label className="login-label">Email</label>
              <div className="login-input-wrap">
                <svg className="login-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <input
                  className="login-input"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="login-field">
              <label className="login-label">Password</label>
              <div className="login-input-wrap">
                <svg className="login-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <input
                  className="login-input"
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
                <button
                  type="button"
                  className="login-eye"
                  onClick={() => setShowPass(!showPass)}
                >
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
            </div>

            {/* Forgot */}
            <div className="login-forgot">
              <a href="#">Forgot password?</a>
            </div>

            {/* Submit */}
            <button className="login-btn" type="submit" disabled={loading}>
              {loading ? (
                <><span className="login-spinner" /> Signing in…</>
              ) : (
                <>
                  Sign In
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </>
              )}
            </button>
          </form>

          <div className="login-divider">
            <div className="login-divider-line" />
            <span>or</span>
            <div className="login-divider-line" />
          </div>

          {/* Signup */}
          <div className="login-signup">
            Don't have an account?{" "}
            <button onClick={() => navigate("/signup")}>Create one</button>
          </div>
        </div>

        <div className="login-footer">© 2025 Social. All rights reserved.</div>
      </div>
    </>
  );
}

export default Login;

