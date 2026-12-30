"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function ClientProfile() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState(null);
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState({ open: false, images: [], index: 0 });

  useEffect(() => {
    let mounted = true;
    const resolveEmail = async () => {
      const params = searchParams.then ? await searchParams : searchParams;
      const email = params.get("email");
      if (!mounted) return;
      setEmail(email);
      if (!email) {
        setLoading(false);
        return;
      }
      fetch(`/api/rokovi?email=${encodeURIComponent(email)}`)
        .then((r) => r.json())
        .then((d) => {
          if (!mounted) return;
          setPosts(d);
          setLoading(false);
        });
    };
    resolveEmail();
    return () => {
      mounted = false;
    };
  }, [searchParams]);

  useEffect(() => {
    let mounted = true;
    fetch("/api/auth/session")
      .then((r) => r.json())
      .then((d) => {
        if (!mounted) return;
        setUser(d.user);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleDelete = async (id) => {
    if (!user) return;
    if (!window.confirm("Delete this post?")) return;
    await fetch(`/api/rokovi?id=${id}&email=${encodeURIComponent(user.email)}`, {
      method: "DELETE",
    });
    if (!email) return;
    const res = await fetch(`/api/rokovi?email=${encodeURIComponent(email)}`);
    const d = await res.json();
    setPosts(d);
  };

  const author = posts[0]?.author;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/page1"
          className="flex items-center gap-2 rounded-lg bg-input px-3 py-2 text-sm font-medium text-muted border border-border hover:bg-muted transition-colors"
        >
          ← Back
        </Link>
      </div>

      <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
        <div className="text-center mb-8">
          {author?.picture ? (
            <img src={author.picture} alt="" className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-primary/20" />
          ) : (
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-4xl mx-auto mb-4 border-4 border-primary/20 shadow-lg shadow-primary/30">
              {(author?.name || "U").charAt(0).toUpperCase()}
            </div>
          )}
          <h1 className="text-2xl font-bold tracking-tight">{author?.name || email}</h1>
          <p className="text-muted mt-1">{author?.email || email}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <StatCard title="Posts" value={posts.length} />
          <StatCard title="Joined" value="2024" />
          <StatCard title="Faculty" value="Mechanical Eng." />
        </div>

        <div className="space-y-5">
          <h2 className="text-lg font-bold mb-4">Posts</h2>
          {posts.length === 0 ? (
            <div className="text-center py-12 rounded-xl border-2 border-dashed border-border bg-input/50">
              <p className="text-muted">No posts yet.</p>
            </div>
          ) : (
            posts.map((p) => {
              const isOwner = user?.email === p.author?.email;
              return (
                <div key={p._id} className="rounded-xl border border-border bg-background p-5 relative">
                  {isOwner && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(p._id);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-danger text-white flex items-center justify-center text-xs hover:bg-danger/90 transition-colors shadow-sm"
                      title="Delete post"
                      aria-label="Delete post"
                    >
                      ×
                    </button>
                  )}
                  {p.text && (
                    <p className="mb-3 leading-relaxed whitespace-pre-wrap">{p.text}</p>
                  )}
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {p.images?.map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        alt="post"
                        className="h-24 w-24 object-cover rounded-lg border border-border/50 cursor-pointer hover:scale-105 transition-transform"
                        onClick={() => setLightbox({ open: true, images: p.images, index: i })}
                      />
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {lightbox.open && <Lightbox lightbox={lightbox} setLightbox={setLightbox} />}
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="rounded-xl border border-border bg-background p-4">
      <p className="text-xs font-semibold text-muted uppercase tracking-wider">{title}</p>
      <p className="mt-1 text-xl font-bold">{value}</p>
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
