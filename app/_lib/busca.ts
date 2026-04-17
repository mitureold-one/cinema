import { TituloService } from '@/core/service/titulo-service';
import { PesquisaTituloDto } from '@/core/interfaces/dto/pesquisa-dto';

interface ResultadoBusca {
  resultados: PesquisaTituloDto[];
  total: number;
  paginaAtual: number;
  temMais: boolean;
  error?: string;
}

const CARDS_POR_PAGINA_VISUAL = 12;
const CARDS_POR_PAGINA_OMDB = 10;

export function criarHrefBusca(query: string, page: number): string {
  return `/busca?q=${encodeURIComponent(query)}&p=${page}`;
}

export async function buscarPaginaVisual(
  tituloService: TituloService,
  query: string,
  paginaVisual: number
): Promise<ResultadoBusca> {
  const inicioGlobal = (paginaVisual - 1) * CARDS_POR_PAGINA_VISUAL;
  const fimGlobalExclusivo = inicioGlobal + CARDS_POR_PAGINA_VISUAL;

  const paginaOmdbInicial = Math.floor(inicioGlobal / CARDS_POR_PAGINA_OMDB) + 1;
  const paginaOmdbFinalDesejada =
    Math.floor((fimGlobalExclusivo - 1) / CARDS_POR_PAGINA_OMDB) + 1;

  const primeiraPagina = await tituloService.pesquisarFilmes(query, paginaOmdbInicial);
  const total = primeiraPagina.total;
  const ultimaPaginaOmdb = Math.max(1, Math.ceil(total / CARDS_POR_PAGINA_OMDB));
  const paginaOmdbFinal = Math.min(paginaOmdbFinalDesejada, ultimaPaginaOmdb);

  const paginasRestantes =
    paginaOmdbFinal > paginaOmdbInicial
      ? Array.from(
          { length: paginaOmdbFinal - paginaOmdbInicial },
          (_, index) => paginaOmdbInicial + index + 1
        )
      : [];

  const restantes = await Promise.all(
    paginasRestantes.map((numeroPagina) => tituloService.pesquisarFilmes(query, numeroPagina))
  );

  const resultadosOrdenados = [primeiraPagina, ...restantes].flatMap((item) => item.resultados);
  const deslocamentoLocal = inicioGlobal - (paginaOmdbInicial - 1) * CARDS_POR_PAGINA_OMDB;
  const recorte = resultadosOrdenados.slice(
    deslocamentoLocal,
    deslocamentoLocal + CARDS_POR_PAGINA_VISUAL
  );

  return {
    resultados: recorte,
    total,
    paginaAtual: paginaVisual,
    temMais: fimGlobalExclusivo < total,
  };
}