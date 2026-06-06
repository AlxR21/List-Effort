import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const playlists = await prisma.playlist.findMany({
      orderBy: { id: "desc" },
    });
    return NextResponse.json(playlists);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch playlists" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, media } = body;

    if (!title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const newPlaylist = await prisma.playlist.create({
      data: {
        title,
        media,
      },
    });

    return NextResponse.json(newPlaylist, { status: 201 });
  } catch (error: any) {
    if (error.code === 'P2002') {
      return NextResponse.json({ error: "Playlist with this title already exists" }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to create playlist" }, { status: 500 });
  }
}
