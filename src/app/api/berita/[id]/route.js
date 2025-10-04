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

// GET detail berita
export async function GET(req, { params }) {
  const berita = readData();
  const id = parseInt(params.id);
  const item = berita.find((b) => b.id === id);

  if (!item) {
    return NextResponse.json({ error: "Berita tidak ditemukan" }, { status: 404 });
  }
  return NextResponse.json(item);
}

// PUT update berita
export async function PUT(req, { params }) {
  const berita = readData();
  const id = parseInt(params.id);
  const index = berita.findIndex((b) => b.id === id);

  if (index === -1) {
    return NextResponse.json({ error: "Berita tidak ditemukan" }, { status: 404 });
  }

  const body = await req.json();
  berita[index] = { ...berita[index], ...body };
  writeData(berita);

  return NextResponse.json(berita[index]);
}

// DELETE hapus berita
export async function DELETE(req, { params }) {
  let berita = readData();
  const id = parseInt(params.id);
  berita = berita.filter((b) => b.id !== id);

  writeData(berita);
  return NextResponse.json({ message: "Berita berhasil dihapus" });
}
