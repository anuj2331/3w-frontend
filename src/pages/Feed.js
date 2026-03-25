import { useEffect, useState } from "react";
import API from "../services/api";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";
import Navbar from "../components/Navbar";

function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await API.get("/posts");
      setPosts(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const updatePost = (updatedPost) => {
    setPosts((prev) =>
      prev.map((p) => (p._id === updatedPost._id ? updatedPost : p))
    );
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,400;0,600;1,300&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .feed-root {
          --ink: #0f0e0d;
          --paper: #faf8f5;
          --cream: #f2ede6;
          --accent: #c84b2f;
          --accent-pale: #fdf2ef;
          --muted: #9a9490;
          --border: #e0dbd3;
          min-height: 100vh;
          background: var(--paper);
          font-family: 'DM Sans', sans-serif;
        }

        /* ── Page background texture ── */
        .feed-root::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image:
            radial-gradient(circle at 20% 20%, rgba(200,75,47,0.04) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(232,130,58,0.04) 0%, transparent 50%);
          pointer-events: none;
          z-index: 0;
        }

        .feed-body {
          position: relative;
          z-index: 1;
          max-width: 600px;
          margin: 0 auto;
          padding: 28px 16px 80px;
        }

        /* ── Feed header ── */
        .feed-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 22px;
          padding: 0 2px;
        }

        .feed-title {
          font-family: 'Fraunces', serif;
          font-size: 26px;
          font-weight: 600;
          color: var(--ink);
          letter-spacing: -0.03em;
          line-height: 1;
        }

        .feed-title span { color: var(--accent); }

        .feed-count {
          font-size: 12px;
          font-weight: 400;
          color: var(--muted);
          background: var(--cream);
          border: 1px solid var(--border);
          border-radius: 50px;
          padding: 4px 12px;
          letter-spacing: 0.02em;
        }

        /* ── Divider ── */
        .feed-divider {
          height: 1px;
          background: linear-gradient(90deg, var(--accent), transparent);
          margin-bottom: 22px;
          opacity: 0.25;
        }

        /* ── Skeleton loader ── */
        .feed-skeletons {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .feed-skeleton {
          background: var(--paper);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 1px 3px rgba(15,14,13,0.04);
        }

        .feed-skel-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
        }

        .feed-skel-circle {
          width: 38px; height: 38px;
          border-radius: 50%;
          background: var(--cream);
          animation: feed-shimmer 1.4s ease-in-out infinite;
          flex-shrink: 0;
        }

        .feed-skel-line {
          height: 10px;
          border-radius: 6px;
          background: var(--cream);
          animation: feed-shimmer 1.4s ease-in-out infinite;
        }

        .feed-skel-line.short { width: 35%; margin-top: 6px; }
        .feed-skel-line.med   { width: 60%; }
        .feed-skel-line.long  { width: 90%; margin-top: 8px; }
        .feed-skel-line.img   { width: 100%; height: 120px; margin-top: 10px; border-radius: 10px; }

        @keyframes feed-shimmer {
          0%, 100% { opacity: 0.6; }
          50%       { opacity: 1; }
        }

        /* ── Empty state ── */
        .feed-empty {
          text-align: center;
          padding: 60px 20px;
          color: var(--muted);
        }

        .feed-empty-icon {
          width: 52px;
          height: 52px;
          border-radius: 16px;
          background: var(--cream);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
        }

        .feed-empty-icon svg {
          width: 22px;
          height: 22px;
          color: var(--muted);
        }

        .feed-empty-title {
          font-family: 'Fraunces', serif;
          font-size: 17px;
          color: var(--ink);
          margin-bottom: 6px;
        }

        .feed-empty-sub {
          font-size: 13px;
          font-weight: 300;
          line-height: 1.6;
        }

        /* ── Posts list ── */
        .feed-posts {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        /* ── Refresh button ── */
        .feed-refresh {
          display: flex;
          align-items: center;
          gap: 6px;
          background: transparent;
          border: 1px solid var(--border);
          border-radius: 50px;
          padding: 6px 13px;
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          color: var(--muted);
          cursor: pointer;
          transition: all 0.16s ease;
        }

        .feed-refresh:hover {
          border-color: var(--accent);
          color: var(--accent);
          background: var(--accent-pale);
        }

        .feed-refresh svg {
          width: 12px;
          height: 12px;
          transition: transform 0.4s ease;
        }

        .feed-refresh:hover svg { transform: rotate(180deg); }

        /* ── Scroll to top ── */
        .feed-top-btn {
          position: fixed;
          bottom: 28px;
          right: 24px;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--ink);
          border: none;
          color: var(--paper);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 16px rgba(15,14,13,0.2);
          transition: all 0.18s ease;
          z-index: 50;
        }

        .feed-top-btn:hover {
          background: var(--accent);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(200,75,47,0.35);
        }

        .feed-top-btn svg { width: 16px; height: 16px; }
      `}</style>

      <div className="feed-root">
        <Navbar />

        <div className="feed-body">

          {/* Header */}
          <div className="feed-header">
            <h1 className="feed-title">Your Feed<span>.</span></h1>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {!loading && (
                <span className="feed-count">{posts.length} post{posts.length !== 1 ? "s" : ""}</span>
              )}
              <button className="feed-refresh" onClick={fetchPosts}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 4 23 10 17 10" />
                  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                </svg>
                Refresh
              </button>
            </div>
          </div>

          <div className="feed-divider" />

          {/* Create Post */}
          <CreatePost fetchPosts={fetchPosts} />

          {/* Loading skeletons */}
          {loading && (
            <div className="feed-skeletons">
              {[1, 2, 3].map((i) => (
                <div className="feed-skeleton" key={i}>
                  <div className="feed-skel-header">
                    <div className="feed-skel-circle" />
                    <div style={{ flex: 1 }}>
                      <div className="feed-skel-line med" />
                      <div className="feed-skel-line short" />
                    </div>
                  </div>
                  <div className="feed-skel-line long" />
                  <div className="feed-skel-line med" style={{ marginTop: 6 }} />
                  {i === 1 && <div className="feed-skel-line img" />}
                </div>
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loading && posts.length === 0 && (
            <div className="feed-empty">
              <div className="feed-empty-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div className="feed-empty-title">Nothing here yet</div>
              <div className="feed-empty-sub">Be the first to share something<br />worth reading.</div>
            </div>
          )}

          {/* Posts */}
          {!loading && posts.length > 0 && (
            <div className="feed-posts">
              {posts.map((post) => (
                <PostCard
                  key={post._id}
                  post={post}
                  updatePost={updatePost}
                />
              ))}
            </div>
          )}
        </div>

        {/* Scroll to top */}
        <button className="feed-top-btn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      </div>
    </>
  );
}

export default Feed;