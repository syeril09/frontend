"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "../../components/Navbar";

export default function ReporterDashboard() {
  const router = useRouter();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const role = localStorage.getItem("role");

    if (!isLoggedIn || role !== "reporter") {
      router.push("/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-rose-50">
      {/* Navbar global */}
      <Navbar />

      {/* Konten utama */}
      <main className="p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-rose-600">
            ✍️ Dashboard Reporter
          </h1>
          <button
            onClick={handleLogout}
            className="bg-rose-500 text-white px-3 py-1 rounded hover:bg-rose-600 transition"
          >
            Logout
          </button>
        </div>

        <p className="text-gray-700 mb-8">
          Halo Reporter, silakan buat dan kelola berita di portal.
        </p>

        {/* Menu Dashboard */}
        <div className="grid md:grid-cols-2 gap-6">
          <Link
            href="/reporter/tambah"
            className="bg-white rounded-xl shadow-md hover:shadow-lg p-6 border border-rose-200 hover:-translate-y-1 transition transform duration-200"
          >
            <h2 className="text-xl font-semibold text-rose-600 mb-2">➕ Tambah Berita</h2>
            <p className="text-gray-600">
              Buat berita baru untuk ditampilkan di portal.
            </p>
          </Link>

          <Link
            href="/reporter/daftar"
            className="bg-white rounded-xl shadow-md hover:shadow-lg p-6 border border-rose-200 hover:-translate-y-1 transition transform duration-200"
          >
            <h2 className="text-xl font-semibold text-rose-600 mb-2">📋 Daftar Berita</h2>
            <p className="text-gray-600">
              Lihat dan kelola berita yang sudah kamu buat.
            </p>
          </Link>
        </div>
      </main>
    </div>
  );
}
