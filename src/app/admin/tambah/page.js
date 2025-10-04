"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TambahBerita() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    content: "",
    author: "",
    kategori: "Komputer", // default
    jurusan: "",
    tanggal: new Date().toISOString().slice(0, 10),
    gambar: null,
    status: "draft", // default status
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "gambar") setForm({ ...form, gambar: files[0] });
    else setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e, status) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const data = new FormData();
      data.append("title", form.title);
      data.append("content", form.content);
      data.append("author", form.author);
      data.append("kategori", form.kategori);
      data.append("jurusan", form.jurusan);
      data.append("tanggal", form.tanggal);
      data.append("status", status); // kirim status sesuai tombol
      if (form.gambar) data.append("gambar", form.gambar);

      const res = await fetch("http://localhost:5000/articles", {
        method: "POST",
        body: data,
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Gagal menyimpan berita");
      }

      // sukses → ke daftar admin
      router.push("/admin/daftar");
    } catch (err) {
      console.error("TambahBerita error:", err);
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="p-8 bg-rose-50 min-h-screen">
      <h1 className="text-2xl font-bold text-rose-600 mb-6">✍️ Tambah Berita</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="space-y-4 bg-white p-6 rounded-lg shadow-md"
      >
        <input
          name="title"
          placeholder="Judul"
          value={form.title}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />
        <textarea
          name="content"
          placeholder="Isi"
          value={form.content}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded h-40"
        />
        <input
          name="author"
          placeholder="Nama Penulis"
          value={form.author}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <select
          name="kategori"
          value={form.kategori}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        >
          <option value="Komputer">Komputer</option>
          <option value="Pertanian">Pertanian</option>
          <option value="Otomotif">Otomotif</option>
        </select>
        <input
          name="jurusan"
          placeholder="Jurusan"
          value={form.jurusan}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="tanggal"
          type="date"
          value={form.tanggal}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="gambar"
          type="file"
          accept="image/*"
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <div className="flex gap-4">
          <button
            type="button"
            disabled={saving}
            onClick={(e) => handleSubmit(e, "draft")}
            className="px-4 py-2 bg-gray-500 text-white rounded"
          >
            {saving ? "Menyimpan..." : "Simpan Draft"}
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={(e) => handleSubmit(e, "published")}
            className="px-4 py-2 bg-rose-500 text-white rounded"
          >
            {saving ? "Menyimpan..." : "Publikasikan"}
          </button>
        </div>
      </form>
    </main>
  );
}
