import Card from '../Card/page';
import styles from './page.module.css';
import { carregarCarrosselDiretor } from '../../_lib/carrossel-diretor';

interface CarrosselDiretorProps {
  titulo: string;
  diretor: string;
  filmes: string[];
  limite?: number;
}

export default async function CarrosselDiretor({
  titulo,
  diretor,
  filmes,
  limite = 4,
}: CarrosselDiretorProps) {
  const cards = await carregarCarrosselDiretor(filmes, limite);

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>{titulo}</h2>
        <span className={styles.subtitle}>{diretor}</span>
      </div>

      <div className={styles.track}>
        {cards.map((filme) => (
          <div key={filme.idImdb} className={styles.slide}>
            <Card
              href={`/detalhes/${filme.idImdb}`}
              movie={{
                Title: filme.titulo,
                Year: filme.ano,
                Poster: filme.poster,
                imdbRating: filme.notaImdb,
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
