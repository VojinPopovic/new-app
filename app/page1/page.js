"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Page1() {
  const [text, setText] = useState("");
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);
  const [lightbox, setLightbox] = useState({ open: false, images: [], index: 0 });

  const loadPosts = async () => {
    const res = await fetch("/api/rokovi");
    const data = await res.json();
    setPosts(data);
  };

  useEffect(() => {
    fetch("/api/auth/session")
      .then((r) => r.json())
      .then((d) => setUser(d.user));
    loadPosts();
  }, []);

  const handleFiles = (e) => {
    const selected = Array.from(e.target.files || []);
    setFiles(selected);
    setPreviews(selected.map((f) => URL.createObjectURL(f)));
  };

  const removePreview = (index) => {
    const next = [...previews];
    next.splice(index, 1);
    setPreviews(next);
    const nextFiles = [...files];
    nextFiles.splice(index, 1);
    setFiles(nextFiles);
  };

  const uploadImage = async (file) => {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const preset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
    const form = new FormData();
    form.append("file", file);
    form.append("upload_preset", preset);
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: "POST",
      body: form,
    });
    const data = await res.json();
    return data.secure_url;
  };

  const handleDelete = async (id) => {
    if (!user) return;
    if (!window.confirm("Delete this post?")) return;
    await fetch(`/api/rokovi?id=${id}&email=${encodeURIComponent(user.email)}`, {
      method: "DELETE",
    });
    await loadPosts();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim() && files.length === 0) return;
    setLoading(true);
    const images = [];
    for (const f of files) {
      const url = await uploadImage(f);
      if (url) images.push(url);
    }
    await fetch("/api/rokovi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        images,
        author: user ? { name: user.name, email: user.email, picture: user.picture } : null,
      }),
    });
    setText("");
    setFiles([]);
    setPreviews([]);
    await loadPosts();
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg bg-input px-3 py-2 text-sm font-medium text-muted border border-border hover:bg-muted transition-colors"
        >
          ← Home
        </Link>
        {user ? (
          <span className="text-xs font-medium text-muted uppercase tracking-wider">Community feed</span>
        ) : null}
      </div>

      {user && (
        <CreatePostCard
          text={text}
          setText={setText}
          files={files}
          previews={previews}
          removePreview={removePreview}
          handleFiles={handleFiles}
          handleSubmit={handleSubmit}
          loading={loading}
          user={user}
        />
      )}

      <div className="space-y-5">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-bold tracking-tight">Recent posts</h2>
          {!user && (
            <Link
              href="/login"
              className="text-sm font-medium text-primary hover:underline"
            >
              Sign in to post
            </Link>
          )}
        </div>

        {posts.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-border bg-input/50 p-12 text-center">
            <div className="text-4xl mb-3">📭</div>
            <p className="text-muted">No posts yet. Be the first to share something.</p>
          </div>
        ) : (
          posts.map((p) => (
            <PostCard key={p._id} post={p} user={user} handleDelete={handleDelete} setLightbox={setLightbox} />
          ))
        )}
      </div>

      {lightbox.open && (
        <Lightbox lightbox={lightbox} setLightbox={setLightbox} />
      )}
    </div>
  );
}

function CreatePostCard({ text, setText, files, previews, removePreview, handleFiles, handleSubmit, loading, user }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm mb-10">
      <div className="flex items-start gap-3 mb-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
          {user.name?.charAt(0).toUpperCase() || "U"}
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold">{user.name}</p>
          <p className="text-xs text-muted">{user.email}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What's on your mind?"
          rows={4}
          className="input-field min-h-[120px] resize-none"
        />

        {previews.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {previews.map((p, i) => (
              <div key={i} className="relative group">
                <img src={p} alt="preview" className="h-24 w-24 object-cover rounded-lg border border-border" />
                <button
                  type="button"
                  onClick={() => removePreview(i)}
                  className="absolute -top-2 -right-2 bg-danger text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => {
                const input = document.getElementById("file-input");
                input?.click();
              }}
              className="h-24 w-24 rounded-lg border-2 border-dashed border-border bg-input/50 flex items-center justify-center text-muted hover:border-primary hover:text-primary transition-colors"
            >
              +
            </button>
            <input
              id="file-input"
              type="file"
              accept="image/*"
              multiple
              onChange={handleFiles}
              className="hidden"
            />
          </div>
        )}

        {!previews.length && (
          <div className="flex items-center gap-2">
            <input
              id="file-input"
              type="file"
              accept="image/*"
              multiple
              onChange={handleFiles}
              className="sr-only"
            />
            <button
              type="button"
              onClick={() => {
                const input = document.getElementById("file-input");
                input?.click();
              }}
              className="flex items-center gap-2 rounded-lg border border-border bg-input px-3 py-2 text-sm font-medium text-muted hover:border-primary hover:text-primary transition-colors"
            >
              <span className="text-lg">📷</span> Add images
            </button>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full py-3"
        >
          {loading ? "Posting..." : "Post"}
        </button>
      </form>
    </div>
  );
}

function PostCard({ post, user, handleDelete, setLightbox }) {
  const isOwner = user?.email === post.author?.email;

  return (
    <div className="card-hover rounded-2xl border border-border bg-card p-6 shadow-sm relative">
        <div className="flex items-start gap-3 mb-4">
          <Link
            href={`/profile?email=${encodeURIComponent(post.author?.email || "")}`}
            className="flex-shrink-0"
          >
            {post.author?.picture ? (
              <img src={post.author.picture} alt="" className="w-10 h-10 rounded-full object-cover border border-border/50" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                {post.author?.name?.charAt(0).toUpperCase() || "U"}
              </div>
            )}
          </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Link
              href={`/profile?email=${encodeURIComponent(post.author?.email || "")}`}
              className="text-sm font-semibold hover:underline truncate"
            >
              {post.author?.name || "Anonymous"}
            </Link>
            <span className="text-xs text-muted">• {new Date(post.createdAt || Date.now()).toLocaleDateString()}</span>
          </div>
          {isOwner && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDelete(post._id);
              }}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-danger text-white flex items-center justify-center text-xs hover:bg-danger/90 transition-colors shadow-sm"
              title="Delete post"
              aria-label="Delete post"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {post.text && (
        <p className="mb-4 leading-relaxed whitespace-pre-wrap">{post.text}</p>
      )}

      <div className="flex gap-2 mt-4 flex-wrap">
        {post.images?.map((img, i) => (
          <img
            key={i}
            src={img}
            alt="post"
            className="h-32 w-32 object-cover rounded-xl border border-border/50 cursor-pointer hover:scale-105 transition-transform"
            onClick={() => setLightbox({ open: true, images: post.images, index: i })}
          />
        ))}
      </div>
    </div>
  );
}

function Lightbox({ lightbox, setLightbox }) {
  return (
    <div
      className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 backdrop-blur-sm"
      onClick={() => setLightbox({ ...lightbox, open: false })}
    >
      <button
        className="absolute left-4 text-white text-4xl z-10"
        onClick={(e) => {
          e.stopPropagation();
          setLightbox((l) => ({ ...l, index: (l.index - 1 + l.images.length) % l.images.length }));
        }}
      >
        ‹
      </button>
      <img
        src={lightbox.images[lightbox.index]}
        alt="full"
        className="max-h-[85vh] max-w-[85vw] object-contain"
        onClick={(e) => e.stopPropagation()}
      />
      <button
        className="absolute right-4 text-white text-4xl z-10"
        onClick={(e) => {
          e.stopPropagation();
          setLightbox((l) => ({ ...l, index: (l.index + 1) % l.images.length }));
        }}
      >
        ›
      </button>
      <button
        className="absolute top-4 right-4 text-white/60 hover:text-white text-2xl z-10"
        onClick={() => setLightbox({ ...lightbox, open: false })}
      >
        ✕
      </button>
    </div>
  );
}
