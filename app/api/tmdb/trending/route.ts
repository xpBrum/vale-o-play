import { NextResponse } from "next/server";

export const revalidate = 3600;

export async function GET() {
  const token = process.env.TMDB_ACCESS_TOKEN;

  if (!token) {
    return NextResponse.json(
      { error: "TMDB_ACCESS_TOKEN não configurado no servidor." },
      { status: 503 }
    );
  }

  try {
    const response = await fetch(
      "https://api.themoviedb.org/3/trending/all/week?language=pt-BR",
      {
        headers: {
          Authorization: `Bearer ${token}`,
          accept: "application/json",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Não foi possível consultar o catálogo TMDB." },
        { status: response.status }
      );
    }

    const data = await response.json();
    const results = (data.results ?? [])
      .filter((item: { media_type?: string; poster_path?: string | null }) =>
        (item.media_type === "movie" || item.media_type === "tv") &&
        Boolean(item.poster_path)
      )
      .slice(0, 24);

    return NextResponse.json({ results });
  } catch {
    return NextResponse.json(
      { error: "Falha de comunicação com o TMDB." },
      { status: 502 }
    );
  }
}
