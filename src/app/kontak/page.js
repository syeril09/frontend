// src/app/kontak/page.js
"use client";
import { useState } from "react";
import Link from "next/link";

export default function KontakPage() {
  const [form, setForm] = useState({ nama: "", email: "", pesan: "" });
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form saran dikirim:", form);
    setSuccess(true);
    setForm({ nama: "", email: "", pesan: "" });
  };

  return (
    <main className="bg-rose-100 min-h-screen">
      {/* Header / Navbar */}
      <header className="mb-8 bg-rose-300 text-white py-6 shadow-lg relative overflow-hidden">
        <div className="relative z-10 container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <h1 className="text-3xl font-extrabold">Portal Berita SMKN 8 Jember</h1>

          <nav className="mt-4 md:mt-0">
            <ul className="flex space-x-6 font-medium">
              <li>
                <Link href="/home" className="hover:text-rose-100">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-rose-100">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-rose-100">
                  Kontak
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Konten */}
      <section className="container mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-6 text-rose-600">📞 Kontak Kami</h1>

        {/* Info Kontak */}
        <div className="bg-white shadow-md rounded-2xl p-6 mb-8">
          <p className="mb-4">
            Jika ada pertanyaan, kerja sama, atau ingin memberikan masukan,
            silakan hubungi kami melalui informasi berikut:
          </p>
          <ul className="space-y-2 text-gray-700">
            <li>📍 Alamat: Jl. Raya Semboro, Jember</li>
            <li>📧 Email: smkn8jember@example.com</li>
            <li>📱 Telepon: 0812-3456-7890</li>
          </ul>
        </div>

        {/* Form Saran */}
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-2xl font-semibold mb-4 text-rose-600">
            💬 Kirim Saran atau Pesan
          </h2>
          {success && (
            <p className="mb-4 text-green-600">
              ✅ Terima kasih, pesan kamu sudah terkirim!
            </p>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="nama"
              placeholder="Nama Anda"
              value={form.nama}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Anda"
              value={form.email}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
              required
            />
            <textarea
              name="pesan"
              placeholder="Tulis pesan atau saran Anda..."
              rows="5"
              value={form.pesan}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
              required
            ></textarea>
            <button
              type="submit"
              className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3 rounded-lg transition"
            >
              Kirim Pesan
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-12 py-6 bg-rose-300 text-center text-white text-sm">
        &copy; {new Date().getFullYear()} Portal Berita SMKN 8 Jember
      </footer>
    </main>
  );
}
