import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

export async function analyzeReviews(movie) {
  const reviews = movie.reviews;
  if (!reviews || reviews.length === 0) return null;

  // Grab the first 15 reviews
  const reviewTexts = reviews.slice(0, 15).map(r => r.content).join("\n\n---\n\n");

  // Construct a much smarter prompt using the movie metadata
  const prompt = `
  You are an expert film analyst. I am giving you the metadata for the movie "${movie.Title}" and a set of raw audience reviews. 
  
  Movie Context:
  - Director: ${movie.Director}
  - Genre: ${movie.Genre}
  - Box Office: ${movie.BoxOffice || 'Unknown'}
  - Awards: ${movie.Awards || 'None'}
  - IMDb Rating: ${movie.imdbRating}

  Audience Reviews:
  ${reviewTexts}

  Task: 
  Based on BOTH the movie context and the audience reviews, extract key insights.
  1. Provide a concise summary of the overall audience consensus. If there is a contrast between the movie's commercial success/awards and the audience reviews, mention it.
  2. Classify the overall sentiment (Positive, Mixed, or Negative).
  3. Extract 3 to 4 key insights or recurring themes mentioned by the audience.

  Respond ONLY with a valid JSON object in this exact format. Do not use markdown blocks or backticks:
  {
    "summary": "Short summary here",
    "sentiment": "Positive",
    "keyInsights": ["Insight 1", "Insight 2", "Insight 3"]
  }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", 
      contents: prompt,
    });
    
    let text = response.text;
    text = text.replace(/```json/gi, '').replace(/```/g, '').trim();

    return JSON.parse(text);
  } catch (err) {
    console.error("AI parse error", err);
    return { 
      summary: "Could not generate insights at this time.", 
      sentiment: "N/A", 
      keyInsights: [] 
    };
  }
}