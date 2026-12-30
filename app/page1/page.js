"use client";

import { useState } from "react";

export default function Page1() {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);

  const handleFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text && !file) return;
    setLoading(true);
    let imageUrl = null;
    if (file) {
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
      imageUrl = data.secure_url;
    }
    setPosts((p) => [{ text, imageUrl, id: Date.now() }, ...p]);
    setText("");
    setFile(null);
    setPreview(null);
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">Primeri rokova i kolokvijuma</h1>
      <form onSubmit={handleSubmit} className="space-y-4 mb-8">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Napiši post..."
          className="w-full border rounded p-2"
        />
        <input type="file" accept="image/*" onChange={handleFile} />
        {preview && <img src={preview} alt="preview" className="max-h-40" />}
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Uploading..." : "Post"}
        </button>
      </form>
      <div className="space-y-6">
        {posts.map((p) => (
          <div key={p.id} className="border rounded p-4">
            {p.text && <p>{p.text}</p>}
            {p.imageUrl && <img src={p.imageUrl} alt="post" className="mt-2 max-h-64" />}
          </div>
        ))}
      </div>
    </div>
  );
}
