"use client";

import styles from './page.module.css';
import { useReturnNavigation } from '../../_hooks/useReturnNavigation';

export default function ReturnButton() {
  const { handleReturn } = useReturnNavigation();

  return (
    <button type="button" className={styles.returnButton} onClick={handleReturn}>
      Voltar
    </button>
  );
}
