import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { Star } from 'lucide-react';
import { normalizeCardMovie } from '../../_lib/card-movie';

interface CardMovie {
  Title: string;
  Year: string;
  Poster: string;
  imdbRating: string;
}

interface CardProps {
  movie?: CardMovie;
  href?: string;
}

export default function Card({ movie, href }: CardProps) {
  const { Title, Year, Poster, imdbRating } = normalizeCardMovie(movie);

  const content = (
    <>
      <div className={styles.posterWrapper}>
        <Image 
          src={Poster}
          alt={Title}
          fill
          className={styles.poster}
        />
        <div className={styles.overlay}>
          <div className={styles.rating}>
            <Star size={16} fill="#cfb53b" color="#cfb53b" />
            <span>{imdbRating}</span>
          </div>
          <span className={styles.detailsBtn}>VER DETALHES</span>
        </div>
      </div>
      <div className={styles.info}>
        <h3 className={styles.title}>{Title}</h3>
        <span className={styles.year}>{Year}</span>
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={styles.card}>
        {content}
      </Link>
    );
  }

  return (
    <div className={styles.card}>
      {content}
    </div>
  );
}