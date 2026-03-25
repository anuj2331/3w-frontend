import { useState, useRef } from "react";
import API from "../services/api";

function CreatePost({ fetchPosts }) {
  const [text, setText] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);
  const textRef = useRef(null);

  const handlePost = async () => {
    if (!text && !image) return;
    setLoading(true);
    try {
      await API.post("/posts", { text, image });
      setText("");
      setImage("");
      fetchPosts();
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") handlePost();
  };

  const isEmpty = !text && !image;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,400;0,600;1,300&family=DM+Sans:wght@300;400;500&display=swap');

        .cp-root {
          --ink: #0f0e0d;
          --paper: #faf8f5;
          --cream: #f2ede6;
          --accent: #c84b2f;
          --accent-pale: #f5e8e4;
          --muted: #9a9490;
          --border: #e0dbd3;
          --shadow: 0 1px 3px rgba(15,14,13,0.06), 0 4px 16px rgba(15,14,13,0.08);
          font-family: 'DM Sans', sans-serif;
        }

        .cp-card {
          background: var(--paper);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 20px;
          box-shadow: var(--shadow);
          max-width: 560px;
          margin: 24px auto;
          position: relative;
          overflow: hidden;
          transition: box-shadow 0.2s ease;
        }

        .cp-card:focus-within {
          box-shadow: 0 2px 6px rgba(15,14,13,0.08), 0 8px 28px rgba(15,14,13,0.12);
        }

        .cp-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--accent), #e8823a, #c84b2f);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .cp-card:focus-within::before { opacity: 1; }

        .cp-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .cp-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent), #e8823a);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Fraunces', serif;
          font-size: 15px;
          color: white;
          font-weight: 600;
          flex-shrink: 0;
        }

        .cp-label {
          font-family: 'Fraunces', serif;
          font-size: 15px;
          font-weight: 400;
          color: var(--ink);
          line-height: 1;
        }

        .cp-sublabel {
          font-size: 11px;
          color: var(--muted);
          margin-top: 2px;
          letter-spacing: 0.02em;
          font-weight: 300;
        }

        .cp-textarea {
          width: 100%;
          min-height: 90px;
          border: none;
          background: transparent;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 300;
          color: var(--ink);
          resize: none;
          outline: none;
          line-height: 1.65;
          caret-color: var(--accent);
          box-sizing: border-box;
        }

        .cp-textarea::placeholder {
          color: #c5bfb8;
          font-style: italic;
          font-family: 'Fraunces', serif;
          font-weight: 300;
        }

        .cp-divider {
          height: 1px;
          background: var(--border);
          margin: 14px 0;
        }

        .cp-img-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .cp-img-icon {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          background: var(--cream);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .cp-img-icon svg {
          width: 15px;
          height: 15px;
          color: var(--muted);
        }

        .cp-img-input {
          flex: 1;
          border: none;
          background: transparent;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 300;
          color: var(--ink);
          outline: none;
          caret-color: var(--accent);
        }

        .cp-img-input::placeholder { color: #c5bfb8; }

        .cp-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 16px;
        }

        .cp-hint {
          font-size: 11px;
          color: var(--muted);
          letter-spacing: 0.02em;
        }

        .cp-btn {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 9px 20px;
          border-radius: 50px;
          border: none;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.02em;
          transition: all 0.18s ease;
        }

        .cp-btn-active {
          background: var(--ink);
          color: var(--paper);
        }

        .cp-btn-active:hover {
          background: var(--accent);
          transform: translateY(-1px);
          box-shadow: 0 4px 14px rgba(200,75,47,0.35);
        }

        .cp-btn-active:active { transform: translateY(0); }

        .cp-btn-inactive {
          background: var(--cream);
          color: var(--muted);
          cursor: not-allowed;
        }

        .cp-btn-loading {
          background: var(--cream);
          color: var(--muted);
          cursor: wait;
        }

        .cp-spinner {
          width: 13px;
          height: 13px;
          border: 2px solid currentColor;
          border-top-color: transparent;
          border-radius: 50%;
          animation: cp-spin 0.7s linear infinite;
        }

        @keyframes cp-spin { to { transform: rotate(360deg); } }
      `}</style>

      <div className="cp-root">
        <div className="cp-card">
          <div className="cp-header">
            <div className="cp-avatar">Y</div>
            <div>
              <div className="cp-label">Share a thought</div>
              <div className="cp-sublabel">What's on your mind today?</div>
            </div>
          </div>

          <textarea
            ref={textRef}
            className="cp-textarea"
            placeholder="Something worth saying…"
            value={text}
            maxLength={280}
            onChange={(e) => setText(e.target.value)}
            onFocus={() => setFocused("text")}
            onBlur={() => setFocused(null)}
            onKeyDown={handleKeyDown}
            rows={3}
          />

          <div className="cp-divider" />

          <div className="cp-img-row">
            <div className="cp-img-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
            <input
              className="cp-img-input"
              placeholder="Paste an image URL (optional)"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              onFocus={() => setFocused("image")}
              onBlur={() => setFocused(null)}
            />
          </div>

          <div className="cp-footer">
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              {text.length > 0 && (
                <span style={{ fontSize: 11, color: text.length > 240 ? "#c84b2f" : "#9a9490" }}>
                  {280 - text.length}
                </span>
              )}
              <span className="cp-hint">⌘↵ to post</span>
            </div>

            <button
              className={`cp-btn ${loading ? "cp-btn-loading" : isEmpty ? "cp-btn-inactive" : "cp-btn-active"}`}
              onClick={handlePost}
              disabled={isEmpty || loading}
            >
              {loading ? (
                <>
                  <span className="cp-spinner" />
                  Posting…
                </>
              ) : (
                <>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                  Publish
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default CreatePost;