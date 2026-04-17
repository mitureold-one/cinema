import { Search } from 'lucide-react';
import styles from './page.module.css';

export default function Searcher() {
  return (
    <div className={styles.wrapper}>
      <form className={styles.searchContainer} action="/busca" method="get">
        <Search className={styles.icon} size={20} />
        <input
          name="q"
          type="text"
          placeholder="Busque por filmes, diretores ou classicos..."
          className={styles.input}
          defaultValue=""
        />
        <input type="hidden" name="p" value="1" />
        <button className={styles.searchButton}>BUSCAR</button>
      </form>
    </div>
  );
}
