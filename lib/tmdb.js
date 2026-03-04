export async function fetchTMDbMovie(imdbId) {
  // Step 1: Convert IMDb ID to TMDb movie ID
  const findRes = await fetch(
    `https://api.themoviedb.org/3/find/${imdbId}?api_key=${process.env.TMDB_API_KEY}&external_source=imdb_id`
  );
  const findData = await findRes.json();

  if (!findData.movie_results || findData.movie_results.length === 0) {
    return null;
  }

  const tmdbId = findData.movie_results[0].id;

  // Step 2: Fetch credits (cast)
  const creditsRes = await fetch(
    `https://api.themoviedb.org/3/movie/${tmdbId}/credits?api_key=${process.env.TMDB_API_KEY}`
  );
  const creditsData = await creditsRes.json();

  // Step 3: Fetch reviews
  const reviewsRes = await fetch(
    `https://api.themoviedb.org/3/movie/${tmdbId}/reviews?api_key=${process.env.TMDB_API_KEY}`
  );
  const reviewsData = await reviewsRes.json();

  return {
    cast: creditsData.cast.map((c) => ({
      name: c.name,
      character: c.character,
      profile_path: c.profile_path,
    })),
    reviews: reviewsData.results.map((r) => ({
      author: r.author,
      content: r.content,
    })),
  };
}