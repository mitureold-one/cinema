import Image from 'next/image'
import Link from 'next/link'
import styles from './page.module.css'

export default function Logo() {
    return (
        <Link href="/" className={styles.logoLink}>
            <div className={styles.logoContainer}>
                <Image
                    src="/Absolute.jpg"
                    alt="Logo Absolute Cinema"
                    fill
                    className={styles.logoImage}
                    priority
                />
                <h1 className={styles.logoTitle}>
                   ABSOLUTE <br />
                   CINEMA
                </h1>
            </div>
        </Link>
    );
}