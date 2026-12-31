"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center">

      <p className="font-brand text-[10px] uppercase tracking-[0.35em] text-rust-500 font-semibold mb-3">
        Zabak Mua
      </p>

      <h1 className="font-serif text-[34px] md:text-[48px] text-maple-900 leading-tight font-medium mb-4">
        Something went <span className="italic text-rust-500">wrong.</span>
      </h1>

      <p className="font-sans text-[14px] text-maple-900/65 mb-8 max-w-md leading-relaxed">
        We apologize for the inconvenience. Zabak Mua is experiencing a temporary issue. Please try again or return to the homepage.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => reset()}
          className="rounded-md bg-rust-500 px-8 py-3.5 font-brand text-[11px] font-bold uppercase tracking-[0.18em] text-cream transition-all hover:bg-rust-700"
        >
          Try Again
        </button>

        <Link
          href="/"
          className="rounded-md border border-maple-900/25 px-8 py-3.5 font-brand text-[11px] font-bold uppercase tracking-[0.18em] text-maple-900 transition-all hover:bg-maple-900 hover:text-cream"
        >
          Return to Home
        </Link>
      </div>

    </div>
  );
}
