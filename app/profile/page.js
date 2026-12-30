"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function ProfilePage() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!email) return;
    fetch(`/api/rokovi?email=${encodeURIComponent(email)}`)
      .then((r) => r.json())
      .then((d) => {
        setPosts(d);
        setLoading(false);
      });
  }, [email]);

  if (loading) return <div className="p-8">Loading...</div>;

  const author = posts[0]?.author;

  return (
    <div className="max-w-2xl mx-auto p-8">
      <Link href="/page1" className="inline-block mb-4 text-blue-600 hover:underline">
        ← Back
      </Link>
      <div className="flex items-center gap-4 mb-6">
        {author?.picture && <img src={author.picture} alt="" className="h-16 w-16 rounded-full" />}
        <h1 className="text-2xl font-bold">{author?.name || email}</h1>
      </div>
      <div className="space-y-6">
        {posts.map((p) => (
          <div key={p._id} className="border rounded p-4">
            {p.text && <p>{p.text}</p>}
            <div className="flex gap-2 mt-2 flex-wrap">
              {p.images?.map((img, i) => (
                <img key={i} src={img} alt="post" className="h-20 w-20 object-cover rounded" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
