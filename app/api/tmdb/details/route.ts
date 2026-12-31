import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const token = process.env.TMDB_ACCESS_TOKEN;
  const id = request.nextUrl.searchParams.get("id");
  const type = request.nextUrl.searchParams.get("type");

  if (!token) {
    return NextResponse.json({ error: "TMDB_ACCESS_TOKEN não configurado no servidor." }, { status: 503 });
  }
  if (!id || !/^\d+$/.test(id) || (type !== "movie" && type !== "tv")) {
    return NextResponse.json({ error: "Informe um ID e um tipo válidos (movie ou tv)." }, { status: 400 });
  }

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/${type}/${id}?language=pt-BR&append_to_response=credits,watch/providers`,
      {
        headers: { Authorization: `Bearer ${token}`, accept: "application/json" },
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      return NextResponse.json({ error: "Não foi possível carregar os detalhes no TMDB." }, { status: response.status });
    }

    const details = await response.json();
    const providers = details["watch/providers"]?.results?.BR ?? null;

    return NextResponse.json({ details, providers });
  } catch {
    return NextResponse.json({ error: "Falha de comunicação com o TMDB." }, { status: 502 });
  }
}
