import { NextResponse } from "next/server";
import { analyzeReviews } from "@/lib/sentiment";

export async function POST(request) {
  try {
    const body = await request.json();
    const { movie } = body;

    if (!movie || !movie.reviews || movie.reviews.length === 0) {
      return NextResponse.json({ error: "No reviews provided" }, { status: 400 });
    }

    // Pass the whole movie object to our AI logic
    const insights = await analyzeReviews(movie);
    
    return NextResponse.json(insights);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to generate insights" }, { status: 500 });
  }
}