import styles from './page.module.css'
import { getCurrentYear } from '../../_lib/current-year';

export default function Footer() {
    const currentYear = getCurrentYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.content}>
                <div className={styles.branding}>
                    <h2 className={styles.logoText}>ABSOLUTE<span>CINEMA</span></h2>
                    <p>A experiência definitiva para os amantes da sétima arte.</p>
                </div>
                
                <div className={styles.credits}>
                    <p>Desenvolvido por <strong>meitureold-one</strong></p>
                    <p>Dados fornecidos por <strong>OMDb API</strong></p>
                </div>
            </div>

            <div className={styles.bottomBar}>
                <p>&copy; {currentYear} Absolute Cinema - Todos os direitos reservados.</p>
            </div>
        </footer>
    );
}