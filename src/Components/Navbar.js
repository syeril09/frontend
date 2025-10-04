"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-rose-500 text-white px-6 py-4 shadow-md flex justify-between items-center">
      <h1 className="font-bold text-lg">Portal Berita</h1>

      <div className="flex items-center gap-6">
        <Link href="/" className="hover:bg-rose-600 px-3 py-1 rounded transition">
          Home
        </Link>
        <Link href="/kontak" className="hover:bg-rose-600 px-3 py-1 rounded transition">
          Kontak
        </Link>
        {/* Admin & Reporter harus login dulu */}
        <Link href="/login" className="hover:bg-rose-600 px-3 py-1 rounded transition">
          Admin
        </Link>
        <Link href="/login" className="hover:bg-rose-600 px-3 py-1 rounded transition">
          Reporter
        </Link>
      </div>
    </nav>
  );
}
