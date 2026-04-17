import Searcher from '@/app/_components/Searcher/page';
import BuscaResultados from '@/app/_components/BuscaResultados/page';
import styles from './page.module.css';
import { TituloService } from '@/core/service/titulo-service';
import { buscarPaginaVisual } from '@/app/_lib/busca';
import type { PesquisaTituloDto } from '@/core/interfaces/dto/pesquisa-dto';

interface BuscaPageProps {
  searchParams: Promise<{
    q?: string;
    p?: string;
  }>;
}

interface ResultadoBusca {
  resultados: PesquisaTituloDto[];
  total: number;
  paginaAtual: number;
  temMais: boolean;
  error?: string;
}

export default async function BuscaPage({ searchParams }: BuscaPageProps) {
  const params = await searchParams;
  const query = params.q?.trim() ?? '';
  const parsedPage = Number.parseInt(params.p ?? '1', 10);
  const page = Number.isNaN(parsedPage) || parsedPage < 1 ? 1 : parsedPage;

  let resultado: ResultadoBusca = {
    resultados: [],
    total: 0,
    paginaAtual: page,
    temMais: false,
  };

  if (query) {
    const tituloService = new TituloService();

    try {
      resultado = await buscarPaginaVisual(tituloService, query, page);
    } catch (error: unknown) {
      resultado = {
        resultados: [],
        total: 0,
        paginaAtual: page,
        temMais: false,
        error: error instanceof Error ? error.message : 'Erro inesperado na busca.',
      };
    }
  }

  return (
    <section className={styles.contentSection}>
      <Searcher />

      {!query ? (
        <p className={styles.emptyState}>Digite um titulo para iniciar a busca.</p>
      ) : resultado.error ? (
        <p className={styles.error}>{resultado.error}</p>
      ) : (
        <BuscaResultados
          query={query}
          resultados={resultado.resultados}
          total={resultado.total}
          paginaAtual={resultado.paginaAtual}
          temMais={resultado.temMais}
        />
      )}
    </section>
  );
}
