"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/Components/Navbar"; // pakai navbar umum

export default function HomePage() {
  const [berita, setBerita] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const fetchBerita = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("http://localhost:5000/articles", {
          cache: "no-store",
        });
        if (!res.ok) throw new Error("Gagal mengambil data berita");
        const data = await res.json();
        setBerita(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBerita();
  }, []);

  const categories = ["All", "Otomotif", "Komputer", "Pertanian"];
  const filtered =
    filter === "All"
      ? berita
      : berita.filter(
          (b) => (b.kategori || "").toLowerCase() === filter.toLowerCase()
        );

  return (
    <main className="bg-rose-50 min-h-screen">
      {/* Navbar umum */}
      <Navbar />

      {/* Header */}
      <header className="p-8">
        <h1 className="text-3xl font-bold text-rose-600">
          Portal Berita SMKN 8 Jember
        </h1>
        <nav className="mt-4 flex gap-3 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1 rounded text-sm ${
                filter === cat
                  ? "bg-rose-600 text-white"
                  : "bg-white text-gray-700 border"
              }`}
            >
              {cat}
            </button>
          ))}
        </nav>
      </header>

      {/* Konten */}
      <section className="p-8">
        {loading && <p>Memuat berita...</p>}
        {error && <p className="text-red-500">Error: {error}</p>}

        {!loading && !error && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.length === 0 ? (
              <p>Belum ada berita pada kategori ini.</p>
            ) : (
              filtered.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow overflow-hidden"
                >
                  {item.gambar ? (
                    <img
                      src={`http://localhost:5000${item.gambar}`}
                      alt={item.title}
                      className="w-full h-40 object-cover"
                    />
                  ) : (
                    <div className="w-full h-40 bg-gray-200 flex items-center justify-center text-gray-500">
                      Tidak ada gambar
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-semibold text-lg text-rose-600">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-2">
                      {item.kategori} • {item.jurusan || "Umum"}
                    </p>
                    <p className="text-gray-700 line-clamp-3">
                      {item.content}
                    </p>
                    <Link
                      href={`/berita/${item.id}`}
                      className="text-rose-500 mt-2 inline-block hover:underline"
                    >
                      Baca Selengkapnya →
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </section>
    </main>
  );
}
