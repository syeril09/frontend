"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // cek role berdasarkan email & password
    if (email === "kiraniaadela@gmail.com" && password === "12345") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "admin");
      router.push("/admin");
    } else if (email === "reporter@gmail.com" && password === "12345") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "reporter");
      router.push("/reporter");
    } else {
      alert("Email atau password salah!");
    }
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-rose-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Portal Berita - Login
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Masukkan email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-300 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-300 focus:outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-rose-400 text-white py-2 px-4 rounded-lg hover:bg-rose-500 transition"
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
}
