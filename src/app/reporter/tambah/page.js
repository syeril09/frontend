"use client";
import { useState } from "react";

export default function TambahBerita() {
  const [judul, setJudul] = useState("");
  const [isi, setIsi] = useState("");
  const [gambar, setGambar] = useState(null);
  const [kategori, setKategori] = useState("Otomotif");
  const [tanggal, setTanggal] = useState("");
  const [penulis, setPenulis] = useState("");
  const [status, setStatus] = useState(null); // publish / draft

  const handleSubmit = (e, tipe) => {
    e.preventDefault();
    setStatus(tipe);

    // Sementara tampilkan data di console
    console.log({
      judul,
      isi,
      gambar: gambar ? gambar.name : null,
      kategori,
      tanggal,
      penulis,
      status: tipe,
    });

    alert(
      `Berita berhasil disimpan sebagai ${tipe === "publish" ? "Publish" : "Draft"}`
    );

    // reset form
    setJudul("");
    setIsi("");
    setGambar(null);
    setKategori("Otomotif");
    setTanggal("");
    setPenulis("");
  };

  return (
    <div className="min-h-screen bg-pink-50 p-8">
      <h1 className="text-3xl font-bold text-pink-600 mb-6">🆕 Tambah Berita</h1>
      <form className="bg-white p-6 rounded-lg shadow-md border border-pink-200">
        {/* Judul */}
        <div className="mb-4">
          <label className="block font-semibold text-pink-600">Judul</label>
          <input
            type="text"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            className="w-full border border-pink-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-pink-200"
          />
        </div>

        {/* Isi */}
        <div className="mb-4">
          <label className="block font-semibold text-pink-600">Isi Berita</label>
          <textarea
            value={isi}
            onChange={(e) => setIsi(e.target.value)}
            className="w-full border border-pink-300 rounded px-3 py-2 h-40 focus:outline-none focus:ring focus:ring-pink-200"
          ></textarea>
        </div>

        {/* Gambar */}
        <div className="mb-4">
          <label className="block font-semibold text-pink-600">Gambar</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setGambar(e.target.files[0])}
            className="w-full border border-pink-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-pink-200"
          />
          {gambar && (
            <p className="text-sm text-gray-600 mt-1">File: {gambar.name}</p>
          )}
        </div>

        {/* Kategori */}
        <div className="mb-4">
          <label className="block font-semibold text-pink-600">Kategori</label>
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="w-full border border-pink-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-pink-200"
          >
            <option>Otomotif</option>
            <option>Komputer</option>
            <option>Pertanian</option>
          </select>
        </div>

        {/* Tanggal */}
        <div className="mb-4">
          <label className="block font-semibold text-pink-600">Tanggal</label>
          <input
            type="date"
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
            className="w-full border border-pink-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-pink-200"
          />
        </div>

        {/* Penulis */}
        <div className="mb-6">
          <label className="block font-semibold text-pink-600">Penulis</label>
          <input
            type="text"
            value={penulis}
            onChange={(e) => setPenulis(e.target.value)}
            placeholder="Nama reporter"
            className="w-full border border-pink-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-pink-200"
          />
        </div>

        {/* Tombol */}
        <div className="flex gap-4">
          <button
            onClick={(e) => handleSubmit(e, "publish")}
            className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 transition"
          >
            Publish
          </button>
          <button
            onClick={(e) => handleSubmit(e, "draft")}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition"
          >
            Save Draft
          </button>
        </div>
      </form>
    </div>
  );
}
