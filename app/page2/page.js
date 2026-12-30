import Link from "next/link";

export default function Page2() {
  return (
    <div className="max-w-2xl mx-auto p-8">
      <Link href="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-8">
        ← Back
      </Link>
      <div className="rounded-2xl border border-border bg-card p-12 text-center">
        <div className="text-6xl mb-6">❓</div>
        <h2 className="text-2xl font-bold mb-4">Exam Questions</h2>
        <p className="text-muted max-w-lg mx-auto">
          Common oral exam questions and answers coming soon.
        </p>
      </div>
    </div>
  );
}
