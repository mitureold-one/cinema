"use client";

import Card from '../Card/page';
import styles from './page.module.css';
import { useVitrine } from '../../_hooks/useVitrine';

interface VitrineProps {
  titulo: string;
  termo: string;
  tipo: 'movie' | 'series' | 'episode';
  page?: number;
}

export default function Vitrine({ titulo, termo, tipo, page = 1 }: VitrineProps) {
  const { resultados, loading, error } = useVitrine({ termo, tipo, page });

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>{titulo}</h2>
        <span className={styles.subtitle}>
          Busca curada por &quot;{termo}&quot; na página {page}
        </span>
      </div>

      {loading ? <p className={styles.status}>Carregando vitrine...</p> : null}

      {error ? <p className={styles.error}>{error}</p> : null}

      {!error && !loading ? (
        <div className={styles.grid}>
          {resultados.map((filme, index) => (
            <Card
              key={`${tipo}-${termo}-${filme.idImdb}-${index}`}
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
      ) : null}
    </section>
  );
}
