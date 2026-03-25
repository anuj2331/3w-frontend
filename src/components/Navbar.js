import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;600&family=DM+Sans:wght@300;400;500&display=swap');

        .nav-root {
          --ink: #0f0e0d;
          --paper: #faf8f5;
          --cream: #f2ede6;
          --accent: #c84b2f;
          --muted: #9a9490;
          --border: #e0dbd3;
        }

        .nav-bar {
          background: rgba(250, 248, 245, 0.92);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
          padding: 0 28px;
          height: 58px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 100;
          font-family: 'DM Sans', sans-serif;
        }

        .nav-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }

        .nav-logo-mark {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          background: linear-gradient(135deg, #c84b2f, #e8823a);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .nav-logo-mark svg {
          width: 16px;
          height: 16px;
          color: white;
        }

        .nav-title {
          font-family: 'Fraunces', serif;
          font-size: 17px;
          font-weight: 600;
          color: var(--ink);
          letter-spacing: -0.02em;
        }

        .nav-title span {
          color: var(--accent);
        }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .nav-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent), #e8823a);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Fraunces', serif;
          font-size: 13px;
          color: white;
          font-weight: 600;
          cursor: pointer;
        }

        .nav-divider {
          width: 1px;
          height: 20px;
          background: var(--border);
        }

        .nav-logout {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 7px 14px;
          border-radius: 50px;
          border: 1px solid var(--border);
          background: transparent;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 12.5px;
          font-weight: 400;
          color: var(--muted);
          transition: all 0.16s ease;
          letter-spacing: 0.01em;
        }

        .nav-logout:hover {
          border-color: var(--accent);
          color: var(--accent);
          background: #fdf2ef;
        }

        .nav-logout svg {
          width: 13px;
          height: 13px;
        }

        @media (max-width: 480px) {
          .nav-bar { padding: 0 16px; }
          .nav-title { font-size: 15px; }
          .nav-logout span { display: none; }
          .nav-logout { padding: 7px 10px; }
        }
      `}</style>

      <div className="nav-root">
        <nav className="nav-bar">
          {/* Brand */}
          <div className="nav-brand">
            <div className="nav-logo-mark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <span className="nav-title">Social<span>.</span></span>
          </div>

          {/* Right side */}
          <div className="nav-right">
            <div className="nav-avatar">Y</div>
            <div className="nav-divider" />
            <button className="nav-logout" onClick={logout}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}

export default Navbar;