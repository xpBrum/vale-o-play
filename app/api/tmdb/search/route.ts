import { NextRequest, NextResponse } from "next/server";

const genreNames: Record<number, string> = {
  28: "Ação", 12: "Aventura", 16: "Animação", 35: "Comédia",
  80: "Crime", 99: "Documentário", 18: "Drama", 10751: "Família",
  14: "Fantasia", 36: "História", 27: "Terror", 10402: "Música",
  9648: "Mistério", 10749: "Romance", 878: "Ficção científica",
  10770: "Cinema", 53: "Suspense", 10752: "Guerra", 37: "Faroeste",
  10759: "Ação", 10762: "Infantil", 10763: "Notícias", 10764: "Reality",
  10765: "Ficção científica", 10766: "Novela", 10767: "Talk show",
  10768: "Guerra",
};

export async function GET(request: NextRequest) {
  const token = process.env.TMDB_ACCESS_TOKEN;
  const query = request.nextUrl.searchParams.get("query")?.trim();

  if (!token) {
    return NextResponse.json({ error: "TMDB_ACCESS_TOKEN não configurado no servidor." }, { status: 503 });
  }
  if (!query || query.length < 2) {
    return NextResponse.json({ results: [] });
  }

  try {
    const url = new URL("https://api.themoviedb.org/3/search/multi");
    url.searchParams.set("query", query);
    url.searchParams.set("language", "pt-BR");
    url.searchParams.set("include_adult", "false");

    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}`, accept: "application/json" },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Não foi possível pesquisar no TMDB." }, { status: response.status });
    }

    const data = await response.json();
    const results = (data.results ?? [])
      .filter((item: { media_type?: string; poster_path?: string | null }) =>
        (item.media_type === "movie" || item.media_type === "tv") && Boolean(item.poster_path)
      )
      .slice(0, 30)
      .map((item: any) => ({
        id: item.id,
        title: item.title || item.name || "Sem título",
        type: item.media_type === "tv" ? "Série" : "Filme",
        genre: (item.genre_ids || []).map((id: number) => genreNames[id]).filter(Boolean)[0] || "Outros",
        year: Number((item.release_date || item.first_air_date || "").slice(0, 4)) || 0,
        rating: Number(item.vote_average || 0).toFixed(1).replace(".", ","),
        ratingSource: "Nota TMDB",
        platform: "Consulte opções",
        accent: "#657080",
        poster: `https://image.tmdb.org/t/p/w500${item.poster_path}`,
        synopsis: item.overview || "Sinopse não disponível.",
        mediaType: item.media_type,
      }));

    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ error: "Falha de comunicação com o TMDB." }, { status: 502 });
  }
}
