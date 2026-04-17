import Searcher from '@/app/_components/Searcher/page';
import CarrosselDiretor from '@/app/_components/CarrosselDiretor/page';
import { diretoresContestados, scorsese } from '@/app/_data/curadorias';
import styles from './page.module.css';

export default function Home() {
  return (
    <section className={styles.contentSection}>
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Curadoria absoluta</p>
          <h1 className={styles.heroTitle}>Filmes escolhidos com mais criterio e menos excesso.</h1>
          <p className={styles.heroLead}>
            Use a busca ou navegue pelos destaques principais.
          </p>
        </div>

        <Searcher />
      </header>
      
      <CarrosselDiretor
        titulo={scorsese.titulo}
        diretor={scorsese.diretor}
        filmes={scorsese.filmes}
        limite={4}
      />

      <section className={styles.groupSection}>
        <div className={styles.groupStack}>
          {diretoresContestados.map((item) => (
            <CarrosselDiretor
              key={item.diretor}
              titulo={item.titulo}
              diretor={item.diretor}
              filmes={item.filmes}
              limite={4}
            />
          ))}
        </div>
      </section>
    </section>
  );
}