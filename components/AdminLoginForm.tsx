"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (username === "zabak" && password === "zabakglam2026") {
      localStorage.setItem("ma_admin_logged_in", "true");
      router.push("/admin/bookings");
    } else {
      setError("Invalid username or password.");
    }
  };

  return (
    <form onSubmit={handleLogin} className="flex flex-col gap-5">
      <div>
        <label className="mb-2 block font-brand text-[10px] font-bold uppercase tracking-[0.18em] text-maple-900/60">
          Username
        </label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          type="text"
          placeholder="Enter username"
          className="w-full rounded-md border border-maple-900/20 bg-background px-4 py-3.5 font-sans text-[14px] text-maple-900 outline-none transition-colors focus:border-rust-500"
          required
        />
      </div>

      <div>
        <label className="mb-2 block font-brand text-[10px] font-bold uppercase tracking-[0.18em] text-maple-900/60">
          Password
        </label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Enter password"
          className="w-full rounded-md border border-maple-900/20 bg-background px-4 py-3.5 font-sans text-[14px] text-maple-900 outline-none transition-colors focus:border-rust-500"
          required
        />
      </div>

      {error && (
        <p className="text-center font-sans text-[12px] font-medium text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-2 w-full rounded-md bg-rust-500 py-4 text-center font-brand text-[11px] font-bold uppercase tracking-[0.2em] text-cream transition-all hover:bg-rust-700"
      >
        Sign In
      </button>
    </form>
  );
}
