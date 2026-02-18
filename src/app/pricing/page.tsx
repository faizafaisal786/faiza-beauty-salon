"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function PricingPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/services");
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <div className="animate-spin w-10 h-10 border-4 border-pink-200 border-t-pink-500 rounded-full mx-auto mb-4" />
        <p className="text-gray-500">Redirecting to Services...</p>
      </div>
    </div>
  );
}
