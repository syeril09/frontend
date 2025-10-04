"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function KategoriPage() {
  const { nama } = useParams(); // ambil nama kategori dari URL
  const [berita, setBerita] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ambilBerita = async () => {
      try {
        const res = await fetch("/api/berita", { cache: "no-store" });
        const data = await res.json();

        // Filter berita sesuai kategori
        const filtered = data.filter(
          (item) => item.kategori?.toLowerCase() === nama.toLowerCase()
        );

        setBerita(filtered);
      } catch (e) {
        console.error("Gagal ambil berita kategori:", e);
      } finally {
        setLoading(false);
      }
    };
    ambilBerita();
  }, [nama]);

  return (
    <main className="bg-rose-50 min-h-screen">
      <header className="bg-rose-300 text-white py-6 shadow">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            Kategori: {nama.charAt(0).toUpperCase() + nama.slice(1)}
          </h1>
          <Link
            href="/home"
            className="text-sm bg-white text-rose-500 px-3 py-1 rounded hover:bg-rose-100"
          >
            ← Kembali
          </Link>
        </div>
      </header>

      <section className="container mx-auto px-4 py-8">
        {loading ? (
          <p className="text-gray-600">Memuat berita...</p>
        ) : berita.length === 0 ? (
          <p className="text-gray-600">
            Belum ada berita di kategori {nama}.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {berita.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden"
              >
                <img
                  src={item.gambar || "/images/smk.jpg"}
                  alt={item.judul}
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{item.judul}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {item.isi}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {item.kategori} •{" "}
                    {new Date(item.tanggal).toLocaleDateString()}
                  </p>
                  <Link
                    href={`/berita/${item.id}`}
                    className="inline-block mt-2 text-rose-500 hover:underline text-sm font-medium"
                  >
                    Baca Selengkapnya →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
