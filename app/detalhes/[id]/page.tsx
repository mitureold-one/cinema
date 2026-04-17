import Searcher from '@/app/_components/Searcher/page';
import ReturnButton from '@/app/_components/ReturnButton/page';
import DetalheConteudo from '@/app/_components/DetalheConteudo/page';
import styles from './page.module.css';
import { carregarDetalhePageData } from '@/app/_lib/detalhes';

interface DetalhePageProps {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    season?: string;
    epPage?: string;
  }>;
}

export default async function DetalhePage({ params, searchParams }: DetalhePageProps) {
  const { id } = await params;
  const search = await searchParams;
  const data = await carregarDetalhePageData(id, search);

  return (
    <section className={styles.contentSection}>
      <Searcher />
      <ReturnButton />
      <DetalheConteudo id={id} {...data} />
    </section>
  );
}
