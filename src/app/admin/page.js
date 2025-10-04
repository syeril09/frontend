"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/Components/Navbar"; // pakai Navbar utama

export default function AdminDashboard() {
  const router = useRouter();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const role = localStorage.getItem("role");

    if (!isLoggedIn || role !== "admin") {
      router.push("/login");
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-rose-50">
      {/* Navbar dipanggil langsung */}
      <Navbar />

      {/* Konten utama */}
      <main className="p-8 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-rose-600 mb-6">
          📊 Dashboard Admin
        </h1>
        <p className="text-gray-700 mb-8">
          Selamat datang di halaman admin. Silakan pilih menu berikut:
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <a
            href="/admin/daftar"
            className="bg-white rounded-xl shadow-md hover:shadow-lg p-6 border border-rose-200 hover:-translate-y-1 transition transform duration-200"
          >
            <h2 className="text-xl font-semibold text-rose-600 mb-2">
              📑 Daftar Berita
            </h2>
            <p className="text-gray-600">
              Lihat, edit, hapus, dan preview berita yang sudah ada.
            </p>
          </a>

          <a
            href="/admin/tambah"
            className="bg-white rounded-xl shadow-md hover:shadow-lg p-6 border border-rose-200 hover:-translate-y-1 transition transform duration-200"
          >
            <h2 className="text-xl font-semibold text-rose-600 mb-2">
              ✍️ Tambah Berita
            </h2>
            <p className="text-gray-600">
              Buat berita baru untuk ditampilkan di portal.
            </p>
          </a>

          <a
            href="/reporter"
            className="bg-white rounded-xl shadow-md hover:shadow-lg p-6 border border-rose-200 hover:-translate-y-1 transition transform duration-200"
          >
            <h2 className="text-xl font-semibold text-rose-600 mb-2">
              👥 Kelola Reporter
            </h2>
            <p className="text-gray-600">
              Tambah, hapus, atau atur akun reporter.
            </p>
          </a>
        </div>
      </main>
    </div>
  );
}
