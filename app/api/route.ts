import { NextRequest, NextResponse } from 'next/server';
import { TituloService } from '@/core/service/titulo-service';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q')?.trim() ?? '';
  const page = searchParams.get('p') ?? '1';
  const type = searchParams.get('type') as 'movie' | 'series' | 'episode' | null;
  const parsedPage = Number.parseInt(page, 10);
  const safePage = Number.isNaN(parsedPage) || parsedPage < 1 ? 1 : parsedPage;

  if (!query) {
    return NextResponse.json(
      { error: 'Parametro q e obrigatorio' },
      { status: 400 }
    );
  }

  const tituloService = new TituloService();

  try {
    const resultado = await tituloService.pesquisarFilmes(query, safePage, type ?? undefined);
    return NextResponse.json(resultado, { status: 200 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Erro ao processar busca';

    return NextResponse.json(
      { error: message },
      { status: 400 }
    );
  }
}