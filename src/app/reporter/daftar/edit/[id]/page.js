"use client";
import { useParams } from "next/navigation";
import { useState } from "react";

export default function EditBerita() {
  const { id } = useParams();

  const [judul, setJudul] = useState("Inovasi Pertanian Modern");
  const [kategori, setKategori] = useState("Pertanian");
  const [isi, setIsi] = useState("Isi berita lama...");
  const [penulis, setPenulis] = useState("Andi");
  const [status, setStatus] = useState("Draft");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Berita berhasil diupdate!\nJudul: ${judul}\nStatus: ${status}`);
  };

  return (
    <div className="min-h-screen bg-pink-50 p-8">
      <h1 className="text-3xl font-bold text-pink-600 mb-6">✏️ Edit Berita #{id}</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md border border-pink-200"
      >
        <div className="mb-4">
          <label className="block font-semibold text-pink-600">Judul</label>
          <input
            type="text"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            className="w-full border border-pink-300 rounded px-3 py-2"
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold text-pink-600">Kategori</label>
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="w-full border border-pink-300 rounded px-3 py-2"
          >
            <option value="Pertanian">Pertanian</option>
            <option value="Otomotif">Otomotif</option>
            <option value="Komputer">Komputer</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block font-semibold text-pink-600">Isi Berita</label>
          <textarea
            value={isi}
            onChange={(e) => setIsi(e.target.value)}
            className="w-full border border-pink-300 rounded px-3 py-2 h-40"
          ></textarea>
        </div>

        <div className="mb-4">
          <label className="block font-semibold text-pink-600">Penulis</label>
          <input
            type="text"
            value={penulis}
            onChange={(e) => setPenulis(e.target.value)}
            className="w-full border border-pink-300 rounded px-3 py-2"
          />
        </div>

        <div className="mb-6">
          <label className="block font-semibold text-pink-600">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border border-pink-300 rounded px-3 py-2"
          >
            <option value="Draft">Draft</option>
            <option value="Publish">Publish</option>
          </select>
        </div>

        <button
          type="submit"
          className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 transition"
        >
          Simpan Perubahan
        </button>
      </form>
    </div>
  );
}
