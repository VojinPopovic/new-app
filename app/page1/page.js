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
    await fetch(`/api/rokovi?id=${id}&email=${encodeURIComponent(user.email)}`, {
      method: "DELETE",
    });
    await loadPosts();
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text && files.length === 0) return;
    setLoading(true);
    const images = [];
    for (const f of files) {
      const url = await uploadImage(f);
      if (url) images.push(url);
    }
    await fetch("/api/rokovi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, images, author: user ? { name: user.name, email: user.email, picture: user.picture } : null }),
    });
    setText("");
    setFiles([]);
    setPreviews([]);
    await loadPosts();
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <Link href="/" className="inline-block mb-4 text-blue-600 hover:underline">
        ← Home
      </Link>
      <form onSubmit={handleSubmit} className="space-y-4 mb-8">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Napiši post..."
          className="w-full border rounded p-2"
        />
        <input type="file" accept="image/*" multiple onChange={handleFiles} />
        {previews.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {previews.map((p, i) => (
              <img key={i} src={p} alt="preview" className="max-h-24" />
            ))}
          </div>
        )}
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Uploading..." : "Post"}
        </button>
      </form>
      <div className="space-y-6">
        <h2 className="text-xl font-bold">Recent posts</h2>
        {posts.map((p) => (
          <div key={p._id} className="border rounded p-4">
            {p.author ? (
              <Link href={`/profile?email=${encodeURIComponent(p.author.email)}`} className="flex items-center gap-2 mb-2">
                <img src={p.author.picture || ""} alt="" className="h-8 w-8 rounded-full" />
                <span className="font-semibold">{p.author.name}</span>
              </Link>
            ) : (
              <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold">Anonymous</span>
              </div>
            )}
            {user?.email === p.author?.email && (
              <button onClick={() => handleDelete(p._id)} className="text-red-600 text-sm mb-2">
                Delete
              </button>
            )}
            {p.text && <p>{p.text}</p>}
            <div className="flex gap-2 mt-2 flex-wrap">
              {p.images?.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="post"
                  className="h-20 w-20 object-cover rounded cursor-pointer"
                  onClick={() => setLightbox({ open: true, images: p.images, index: i })}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      {lightbox.open && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setLightbox({ ...lightbox, open: false })}
        >
          <button
            className="absolute left-4 text-white text-3xl"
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
            className="max-h-[90vh] max-w-[90vw]"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-4 text-white text-3xl"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((l) => ({ ...l, index: (l.index + 1) % l.images.length }));
            }}
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}
