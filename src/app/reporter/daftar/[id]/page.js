"use client";
import { useParams } from "next/navigation";

export default function PreviewBerita() {
  const { id } = useParams();

  // Dummy berita (sementara hardcode, bisa diganti fetch nanti)
  const berita = {
    id,
    judul: "Inovasi Pertanian Modern",
    kategori: "Pertanian",
    tanggal: "2025-09-30",
    penulis: "Andi",
    isi: "Ini adalah isi berita tentang inovasi di bidang pertanian modern...",
    status: "Draft",
  };

  return (
    <div className="min-h-screen bg-pink-50 p-8">
      <h1 className="text-3xl font-bold text-pink-600 mb-4">{berita.judul}</h1>
      <p className="text-gray-600 mb-2">
        <strong>Kategori:</strong> {berita.kategori} |{" "}
        <strong>Tanggal:</strong> {berita.tanggal} |{" "}
        <strong>Penulis:</strong> {berita.penulis}
      </p>
      <p className="text-sm text-gray-500 mb-4">
        Status: <span className="font-semibold">{berita.status}</span>
      </p>
      <p className="text-gray-800">{berita.isi}</p>
    </div>
  );
}
