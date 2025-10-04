"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function DaftarBerita() {
  const [berita, setBerita] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("http://localhost:5000/articles");
      if (!res.ok) throw new Error("Gagal mengambil data berita");
      const data = await res.json();
      setBerita(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus berita ini?")) return;
    try {
      const res = await fetch(`http://localhost:5000/articles/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Gagal menghapus berita");
      await fetchData(); // reload data
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <p className="p-8">⏳ Loading...</p>;
  if (error) return <p className="p-8 text-red-500">❌ Error: {error}</p>;

  return (
    <main className="p-8 bg-pink-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">📑 Daftar Berita</h1>

      {berita.length === 0 ? (
        <p>Belum ada berita.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {berita.map((item) => {
            const tanggal = item.tanggal || item.createdAt;
            const tanggalFormatted = tanggal
              ? new Date(tanggal).toLocaleDateString()
              : "-";

            return (
              <div key={item.id} className="bg-white p-5 rounded shadow">
                {/* tampilkan gambar kalau ada */}
                {item.gambar && (
                  <img
                    src={`http://localhost:5000${item.gambar}`}
                    alt={item.title}
                    className="w-full h-40 object-cover rounded mb-3"
                  />
                )}

                <h2 className="font-semibold text-lg mb-1">{item.title}</h2>
                <p className="text-sm text-gray-500 mb-3">
                  ✍️ Penulis: {item.author || item.authorId || "-"} <br />
                  📂 Kategori: {item.kategori || "-"} <br />
                  🗓 {tanggalFormatted}
                </p>

                <div className="flex justify-end mt-2 space-x-2">
                  <Link
                    href={`/berita/${item.id}`}
                    className="px-3 py-1 bg-blue-500 text-white rounded"
                  >
                    Preview
                  </Link>
                  <Link
                    href={`/admin/edit/${item.id}`}
                    className="px-3 py-1 bg-yellow-500 text-white rounded"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
