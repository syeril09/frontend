"use client";
import { useState } from "react";
import Link from "next/link";

export default function DaftarBerita() {
  const [berita, setBerita] = useState([
    { id: 1, judul: "Inovasi Pertanian Modern", kategori: "Pertanian", tanggal: "2025-09-30", penulis: "Andi", status: "Draft" },
    { id: 2, judul: "Mobil Listrik Terbaru", kategori: "Otomotif", tanggal: "2025-09-28", penulis: "Budi", status: "Publish" },
    { id: 3, judul: "AI dalam Dunia Komputer", kategori: "Komputer", tanggal: "2025-09-25", penulis: "Siti", status: "Publish" },
  ]);

  const handleDelete = (id) => {
    if (confirm("Apakah yakin ingin menghapus berita ini?")) {
      setBerita(berita.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 p-8">
      <h1 className="text-3xl font-bold text-pink-600 mb-6">📰 Daftar Berita</h1>

      <table className="w-full bg-white shadow-md rounded-lg overflow-hidden border border-pink-200">
        <thead className="bg-pink-100 text-pink-700">
          <tr>
            <th className="px-4 py-2 text-left">Judul</th>
            <th className="px-4 py-2 text-left">Kategori</th>
            <th className="px-4 py-2 text-left">Tanggal</th>
            <th className="px-4 py-2 text-left">Penulis</th>
            <th className="px-4 py-2 text-left">Status</th>
            <th className="px-4 py-2 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {berita.map((item) => (
            <tr key={item.id} className="border-t border-pink-200">
              <td className="px-4 py-2">{item.judul}</td>
              <td className="px-4 py-2">{item.kategori}</td>
              <td className="px-4 py-2">{item.tanggal}</td>
              <td className="px-4 py-2">{item.penulis}</td>
              <td className="px-4 py-2">{item.status}</td>
              <td className="px-4 py-2 text-center flex gap-2 justify-center">
                <Link
                  href={`/reporter/daftar/${item.id}`}
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
                >
                  Preview
                </Link>
                <Link
                  href={`/reporter/daftar/edit/${item.id}`}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
