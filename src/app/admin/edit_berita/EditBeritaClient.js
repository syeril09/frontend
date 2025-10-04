"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function EditBeritaClient({ params }) {
  const router = useRouter();
  const { id } = params; // ✅ ambil id dari params

  const [formData, setFormData] = useState({
    judul: "",
    isi: "",
    kategori: "Otomotif",
    gambar: null,
    preview: "",
    status: "draft", // default draft
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // Ambil data lama
  useEffect(() => {
    const fetchBerita = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/berita/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Gagal mengambil data berita");
        const data = await res.json();
        setFormData({
          judul: data.judul || "",
          isi: data.isi || "",
          kategori: data.kategori || "Otomotif",
          gambar: null,
          preview: data.gambar ? `http://localhost:4000${data.gambar}` : "",
          status: data.status || "draft",
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchBerita();
  }, [id, token]);

  // Input handler
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "gambar") {
      setFormData({
        ...formData,
        gambar: files[0],
        preview: URL.createObjectURL(files[0]),
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Submit handler (draf/publish)
  const handleSubmit = async (e, status) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("judul", formData.judul);
      data.append("isi", formData.isi);
      data.append("kategori", formData.kategori);
      data.append("status", status);
      if (formData.gambar) data.append("gambar", formData.gambar);

      const res = await fetch(`http://localhost:4000/api/berita/${id}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      });
      if (!res.ok) throw new Error("Gagal update berita");

      alert(
        status === "published"
          ? "✅ Berita berhasil dipublikasikan!"
          : "💾 Berita disimpan sebagai draf!"
      );
      router.push("/admin/daftar");
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <p className="p-8 text-gray-600">⏳ Loading...</p>;
  if (error) return <p className="p-8 text-red-500">❌ Error: {error}</p>;

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-200 via-fuchsia-200 to-purple-300 p-8">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">✏️ Edit Berita</h1>
        <form className="space-y-4">
          {/* Judul */}
          <input
            type="text"
            name="judul"
            value={formData.judul}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-pink-400"
            placeholder="Judul Berita"
            required
          />

          {/* Isi */}
          <textarea
            name="isi"
            value={formData.isi}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 h-32 focus:ring-2 focus:ring-pink-400"
            placeholder="Isi Berita"
            required
          />

          {/* Kategori */}
          <select
            name="kategori"
            value={formData.kategori}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-pink-400"
          >
            <option>Otomotif</option>
            <option>Komputer</option>
            <option>Pertanian</option>
          </select>

          {/* Gambar */}
          <div>
            <label className="block mb-1 font-medium">Ganti Gambar:</label>
            <input
              type="file"
              name="gambar"
              accept="image/*"
              onChange={handleChange}
            />
            {formData.preview && (
              <img
                src={formData.preview}
                alt="Preview Gambar"
                className="mt-2 w-full max-h-48 object-cover rounded"
              />
            )}
          </div>

          {/* Tombol */}
          <div className="flex gap-4">
            <button
              onClick={(e) => handleSubmit(e, "draft")}
              className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:opacity-90"
            >
              💾 Simpan Draf
            </button>
            <button
              onClick={(e) => handleSubmit(e, "published")}
              className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:opacity-90"
            >
              🚀 Publikasikan
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
