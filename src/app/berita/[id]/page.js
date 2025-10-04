"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function BeritaDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [berita, setBerita] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBerita = async () => {
      try {
        const res = await fetch(`http://localhost:5000/articles/${id}`);
        if (!res.ok) throw new Error("Berita tidak ditemukan");
        const data = await res.json();
        setBerita(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBerita();
  }, [id]);

  if (loading) return <p className="p-6 text-gray-600">⏳ Memuat berita...</p>;
  if (error) return <p className="p-6 text-red-600">❌ {error}</p>;
  if (!berita) return <p className="p-6 text-gray-600">❌ Berita tidak ditemukan</p>;

  return (
    <main className="container mx-auto px-6 py-10">
      <button
        onClick={() => router.back()}
        className="inline-block mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
      >
        ⬅ Kembali
      </button>

      <article className="bg-white shadow-lg rounded-2xl p-6">
        {/* tampilkan gambar dari backend kalau ada */}
        {berita.gambar ? (
          <img
            src={`http://localhost:5000${berita.gambar}`}
            alt={berita.title}
            className="w-full h-64 object-cover rounded-lg mb-6"
          />
        ) : (
          <img
            src="/images/smk.jpg"
            alt="default"
            className="w-full h-64 object-cover rounded-lg mb-6"
          />
        )}

        <h1 className="text-3xl font-bold mb-4">{berita.title}</h1>
        <p className="text-sm text-gray-500 mb-4">
          Penulis ID: {berita.authorId} •{" "}
          {berita.createdAt
            ? new Date(berita.createdAt).toLocaleDateString()
            : "Tanggal tidak tersedia"}
        </p>
        <p className="text-gray-800 leading-relaxed">{berita.content}</p>
      </article>
    </main>
  );
}
