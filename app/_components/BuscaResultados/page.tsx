import Link from 'next/link';
import Card from '../Card/page';
import styles from '../../busca/page.module.css';
import { PesquisaTituloDto } from '@/core/interfaces/dto/pesquisa-dto';
import { criarHrefBusca } from '@/app/_lib/busca';

interface BuscaResultadosProps {
  query: string;
  resultados: PesquisaTituloDto[];
  total: number;
  paginaAtual: number;
  temMais: boolean;
  loading?: boolean;
  error?: string | null;
}

export default function BuscaResultados({
  query,
  resultados,
  total,
  paginaAtual,
  temMais,
  loading = false,
  error = null,
}: BuscaResultadosProps) {
  if (loading) {
    return <p className={styles.emptyState}>Carregando busca...</p>;
  }

  if (error) {
    return <p className={styles.error}>{error}</p>;
  }

  if (resultados.length === 0) {
    return (
      <p className={styles.emptyState}>
        Nenhum resultado encontrado para &quot;{query}&quot;.
      </p>
    );
  }

  return (
    <>
      <p className={styles.resultInfo}>
        Mostrando resultados para &quot;{query}&quot; ({total} encontrados)
      </p>

      <div className={styles.movieGrid}>
        {resultados.map((filme, index) => (
          <Card
            key={`${filme.idImdb}-${index}`}
            href={`/detalhes/${filme.idImdb}`}
            movie={{
              Title: filme.titulo,
              Year: filme.ano,
              Poster: filme.poster,
              imdbRating: '-',
            }}
          />
        ))}
      </div>

      {resultados.length > 0 ? (
        <div className={styles.pagination}>
          {paginaAtual > 1 ? (
            <Link className={styles.pageButton} href={criarHrefBusca(query, paginaAtual - 1)}>
              Pagina anterior
            </Link>
          ) : (
            <span className={styles.pageButtonDisabled}>Pagina anterior</span>
          )}

          <span className={styles.pageIndicator}>Pagina {paginaAtual}</span>

          {temMais ? (
            <Link className={styles.pageButton} href={criarHrefBusca(query, paginaAtual + 1)}>
              Proxima pagina
            </Link>
          ) : (
            <span className={styles.pageButtonDisabled}>Proxima pagina</span>
          )}
        </div>
      ) : null}
    </>
  );
}