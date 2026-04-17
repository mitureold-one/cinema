import { TituloService, EpisodioSerieDto } from '@/core/service/titulo-service';
import { TituloDto } from '@/core/interfaces/dto/titulo-dto';

export interface DetalhePageData {
  titulo: TituloDto | null;
  mensagem: string | null;
  temporadaAtual: number;
  epPageAtual: number;
  totalPaginasEpisodios: number;
  episodiosPaginados: EpisodioSerieDto[];
  mensagemEpisodios: string | null;
}

const EPISODIOS_POR_PAGINA = 8;

function normalizarNumero(valor: string | undefined, fallback: number): number {
  const parsedValue = Number.parseInt(valor ?? String(fallback), 10);

  if (Number.isNaN(parsedValue) || parsedValue < 1) {
    return fallback;
  }

  return parsedValue;
}

export function criarHrefDetalhe(id: string, temporada: number, epPage: number): string {
  return `/detalhes/${id}?season=${temporada}&epPage=${epPage}`;
}

export async function carregarDetalhePageData(
  id: string,
  searchParams: { season?: string; epPage?: string }
): Promise<DetalhePageData> {
  const tituloService = new TituloService();
  const temporadaSolicitada = normalizarNumero(searchParams.season, 1);
  const epPageSolicitada = normalizarNumero(searchParams.epPage, 1);

  let titulo: TituloDto | null = null;
  let mensagem: string | null = null;
  let mensagemEpisodios: string | null = null;
  let episodiosPaginados: EpisodioSerieDto[] = [];
  let temporadaAtual = temporadaSolicitada;
  let epPageAtual = epPageSolicitada;
  let totalPaginasEpisodios = 1;

  try {
    titulo = await tituloService.buscarTituloPorId(id);
  } catch (error: unknown) {
    mensagem = error instanceof Error ? error.message : 'Erro ao carregar detalhes do titulo.';
  }

  if (titulo?.tipo === 'serie') {
    if (titulo.totalTemporadas && temporadaAtual > titulo.totalTemporadas) {
      temporadaAtual = titulo.totalTemporadas;
    }

    try {
      const episodios = await tituloService.listarEpisodiosDaTemporada(id, temporadaAtual);
      totalPaginasEpisodios = Math.max(1, Math.ceil(episodios.length / EPISODIOS_POR_PAGINA));

      if (epPageAtual > totalPaginasEpisodios) {
        epPageAtual = totalPaginasEpisodios;
      }

      const inicio = (epPageAtual - 1) * EPISODIOS_POR_PAGINA;
      const fim = inicio + EPISODIOS_POR_PAGINA;
      episodiosPaginados = episodios.slice(inicio, fim);
    } catch (error: unknown) {
      mensagemEpisodios =
        error instanceof Error ? error.message : 'Erro ao carregar episodios da serie.';
    }
  }

  return {
    titulo,
    mensagem,
    temporadaAtual,
    epPageAtual,
    totalPaginasEpisodios,
    episodiosPaginados,
    mensagemEpisodios,
  };
}