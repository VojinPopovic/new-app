import Link from "next/link";
import { Suspense } from "react";
import ClientProfile from "./client";

export default function ProfilePage() {
  return (
    <Suspense fallback={
      <div className="max-w-3xl mx-auto p-6 flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-muted text-sm">Loading profile...</p>
        </div>
      </div>
    }>
      <ClientProfile />
    </Suspense>
  );
}
