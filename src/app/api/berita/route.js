import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src/data/berita.json");

function readData() {
  try {
    if (!fs.existsSync(filePath)) return [];
    const fileData = fs.readFileSync(filePath, "utf-8");
    const parsed = JSON.parse(fileData);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("❌ Error baca data:", err);
    return [];
  }
}

function writeData(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// GET semua berita
export async function GET() {
  const berita = readData();
  return NextResponse.json(berita);
}

// POST tambah berita
export async function POST(req) {
  const berita = readData();
  const body = await req.json();

  const newBerita = {
    id: Date.now(),
    judul: body.judul || "Tanpa Judul",
    isi: body.isi || "",
    kategori: body.kategori || "Umum",
    gambar: body.gambar || "/images/default.jpg",
    tanggal: new Date().toISOString(),
  };

  berita.push(newBerita);
  writeData(berita);

  return NextResponse.json(newBerita, { status: 201 });
}
