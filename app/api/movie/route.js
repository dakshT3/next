import { NextResponse } from "next/server";
import { fetchTMDbMovie } from "@/lib/tmdb";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const imdbId = searchParams.get("imdbId");

  if (!imdbId) {
    return NextResponse.json({ error: "IMDb ID is required" }, { status: 400 });
  }

  try {
    const omdbRes = await fetch(
      `http://www.omdbapi.com/?i=${imdbId}&apikey=${process.env.OMDB_API_KEY}`,
      { cache: "no-store" }
    );
    const omdbData = await omdbRes.json();

    const tmdbData = await fetchTMDbMovie(imdbId);

    const combined = {
      ...omdbData,
      cast: tmdbData?.cast || [],
      reviews: tmdbData?.reviews || [],
    };

    return NextResponse.json(combined);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch movie" }, { status: 500 });
  }
}