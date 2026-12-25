const base = "https://api.tvmaze.com";

export async function getShows(query) {
  const path = query
    ? "/search/shows?q=" + encodeURIComponent(query)
    : "/shows?page=0";

  const response = await fetch(base + path, { signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error("HTTP " + response.status);
  const data = await response.json();

  // В поиске каждый сериал лежит в поле show.
  const shows = query ? data.map(item => item.show) : data.slice(0, 12);
  return shows.map(show => ({
    id: show.id,
    name: show.name,
    year: show.premiered?.slice(0, 4) || "Год неизвестен",
    genre: show.genres[0] || "Без жанра",
    poster: show.image?.medium,
    url: show.url
  }));
}
