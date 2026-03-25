import { useState } from "react";
import API from "../services/api";

function PostCard({ post, updatePost }) {
  const [commenting, setCommenting] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [liked, setLiked] = useState(false);
  const [imgError, setImgError] = useState(false);

  const likePost = async () => {
    setLiked(!liked);
    const res = await API.put(`/posts/like/${post._id}`);
    updatePost(res.data);
  };

  const submitComment = async () => {
    if (!commentText.trim()) return;
    const res = await API.post(`/posts/comment/${post._id}`, { text: commentText });
    updatePost(res.data);
    setCommentText("");
    setCommenting(false);
  };

  const initials = post.userId.username?.slice(0, 2).toUpperCase() || "??";
  const timeAgo = post.createdAt
    ? new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(
        Math.round((new Date(post.createdAt) - Date.now()) / 60000), "minutes"
      )
    : "recently";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,400;0,600;1,300&family=DM+Sans:wght@300;400;500&display=swap');

        .pc-root {
          --ink: #0f0e0d;
          --paper: #faf8f5;
          --cream: #f2ede6;
          --accent: #c84b2f;
          --accent-pale: #fdf2ef;
          --muted: #9a9490;
          --border: #e0dbd3;
          --shadow: 0 1px 3px rgba(15,14,13,0.06), 0 4px 16px rgba(15,14,13,0.08);
          font-family: 'DM Sans', sans-serif;
        }

        .pc-card {
          background: var(--paper);
          border: 1px solid var(--border);
          border-radius: 16px;
          max-width: 560px;
          margin: 16px auto;
          overflow: hidden;
          box-shadow: var(--shadow);
          transition: box-shadow 0.2s ease, transform 0.2s ease;
        }

        .pc-card:hover {
          box-shadow: 0 2px 8px rgba(15,14,13,0.08), 0 10px 32px rgba(15,14,13,0.1);
          transform: translateY(-1px);
        }

        .pc-header {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 16px 18px 12px;
        }

        .pc-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: linear-gradient(135deg, #c84b2f, #e8823a);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Fraunces', serif;
          font-size: 13px;
          color: white;
          font-weight: 600;
          flex-shrink: 0;
        }

        .pc-username {
          font-family: 'Fraunces', serif;
          font-size: 14.5px;
          font-weight: 600;
          color: var(--ink);
          line-height: 1;
        }

        .pc-time {
          font-size: 11px;
          color: var(--muted);
          margin-top: 3px;
          font-weight: 300;
        }

        .pc-body {
          padding: 0 18px 14px;
        }

        .pc-text {
          font-size: 14.5px;
          font-weight: 300;
          color: var(--ink);
          line-height: 1.65;
          margin: 0;
        }

        .pc-image {
          width: 100%;
          max-height: 340px;
          object-fit: cover;
          display: block;
          margin-top: 12px;
          border-radius: 10px;
          border: 1px solid var(--border);
        }

        .pc-actions {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 10px 14px;
          border-top: 1px solid var(--border);
        }

        .pc-action-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 7px 13px;
          border-radius: 50px;
          border: none;
          background: transparent;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 12.5px;
          font-weight: 400;
          color: var(--muted);
          transition: all 0.16s ease;
        }

        .pc-action-btn:hover {
          background: var(--cream);
          color: var(--ink);
        }

        .pc-action-btn.liked {
          color: var(--accent);
          background: var(--accent-pale);
        }

        .pc-action-btn svg {
          width: 15px;
          height: 15px;
          transition: transform 0.15s ease;
        }

        .pc-action-btn:hover svg { transform: scale(1.15); }
        .pc-action-btn.liked svg { transform: scale(1.1); }

        .pc-spacer { flex: 1; }

        .pc-comment-box {
          border-top: 1px solid var(--border);
          padding: 12px 16px;
          display: flex;
          gap: 10px;
          align-items: flex-end;
          background: var(--cream);
          animation: pc-slide-in 0.18s ease;
        }

        @keyframes pc-slide-in {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .pc-comment-input {
          flex: 1;
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 8px 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 300;
          color: var(--ink);
          background: var(--paper);
          outline: none;
          resize: none;
          line-height: 1.5;
          caret-color: var(--accent);
          transition: border-color 0.15s;
        }

        .pc-comment-input:focus { border-color: var(--accent); }
        .pc-comment-input::placeholder { color: #c5bfb8; }

        .pc-comment-submit {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: none;
          background: var(--ink);
          color: var(--paper);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: all 0.16s ease;
          margin-bottom: 1px;
        }

        .pc-comment-submit:hover {
          background: var(--accent);
          transform: scale(1.08);
        }

        .pc-comment-submit svg { width: 14px; height: 14px; }

        .pc-comments-list {
          border-top: 1px solid var(--border);
          padding: 10px 18px;
        }

        .pc-comment-item {
          display: flex;
          gap: 8px;
          align-items: flex-start;
          padding: 6px 0;
        }

        .pc-comment-avatar {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: var(--cream);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 9px;
          font-weight: 600;
          color: var(--muted);
          flex-shrink: 0;
          font-family: 'Fraunces', serif;
        }

        .pc-comment-content {
          background: var(--cream);
          border-radius: 10px;
          padding: 6px 11px;
          flex: 1;
        }

        .pc-comment-author {
          font-size: 11px;
          font-weight: 500;
          color: var(--ink);
          font-family: 'Fraunces', serif;
        }

        .pc-comment-text {
          font-size: 12.5px;
          font-weight: 300;
          color: var(--ink);
          margin-top: 1px;
          line-height: 1.5;
        }
      `}</style>

      <div className="pc-root">
        <div className="pc-card">

          {/* Header */}
          <div className="pc-header">
            <div className="pc-avatar">{initials}</div>
            <div>
              <div className="pc-username">@{post.userId.username}</div>
              <div className="pc-time">{timeAgo}</div>
            </div>
          </div>

          {/* Body */}
          <div className="pc-body">
            {post.text && <p className="pc-text">{post.text}</p>}
            {post.image && !imgError && (
              <img
                className="pc-image"
                src={post.image}
                alt="post"
                onError={() => setImgError(true)}
              />
            )}
          </div>

          {/* Actions */}
          <div className="pc-actions">
            <button
              className={`pc-action-btn ${liked ? "liked" : ""}`}
              onClick={likePost}
            >
              <svg viewBox="0 0 24 24" fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {post.likes.length}
            </button>

            <button
              className="pc-action-btn"
              onClick={() => setCommenting(!commenting)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              {post.comments.length}
            </button>

            <div className="pc-spacer" />

            <button className="pc-action-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
            </button>
          </div>

          {/* Comment input */}
          {commenting && (
            <div className="pc-comment-box">
              <textarea
                className="pc-comment-input"
                placeholder="Write a comment…"
                value={commentText}
                rows={1}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") submitComment();
                }}
              />
              <button className="pc-comment-submit" onClick={submitComment}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
          )}

          {/* Comments list */}
          {post.comments.length > 0 && (
            <div className="pc-comments-list">
              {post.comments.map((c, i) => (
                <div className="pc-comment-item" key={i}>
                  <div className="pc-comment-avatar">
                    {c.userId?.username?.slice(0, 2).toUpperCase() || "??"}
                  </div>
                  <div className="pc-comment-content">
                    <div className="pc-comment-author">@{c.userId?.username || "user"}</div>
                    <div className="pc-comment-text">{c.text}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </>
  );
}

export default PostCard;