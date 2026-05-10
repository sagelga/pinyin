'use client';

import Link from 'next/link';
import styles from './Footer.module.css';

interface LinkItem {
    name: string;
    href: string;
    external?: boolean;
}

interface LinkColumn {
    title: string;
    links: LinkItem[];
}

const Footer: React.FC = () => {
    const footerColumns: LinkColumn[] = [
        {
            title: 'Product',
            links: [
                { name: 'Home', href: '/' },
                { name: 'About', href: '/#about' },
            ],
        },
        {
            title: 'Connect',
            links: [
                {
                    name: 'GitHub',
                    href: 'https://github.com/sagelga/pinyin',
                    external: true,
                },
                {
                    name: 'LinkedIn',
                    href: 'https://www.linkedin.com/in/kunanon/',
                    external: true,
                },
            ],
        },
    ];

    return (
        <footer className={styles.footer}>
            <div className={styles['footer-container']}>
                <div className={styles['footer-top']}>
                    <div className={styles['footer-brand']}>
                        <Link href="/" className={styles['footer-logo-text']}>
                            Pinyin Converter
                        </Link>
                        <p className={styles['footer-tagline']}>
                            Convert Chinese characters to Pinyin instantly.
                        </p>
                    </div>
                    <div className={styles['footer-columns']}>
                        {footerColumns.map((column, index) => (
                            <div key={index} className={styles['footer-col']}>
                                <p className={styles['footer-col-title']}>
                                    {column.title}
                                </p>
                                <ul>
                                    {column.links.map((link, linkIndex) => (
                                        <li key={linkIndex}>
                                            {link.external ? (
                                                <a
                                                    href={link.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    {link.name}
                                                </a>
                                            ) : (
                                                <Link href={link.href}>
                                                    {link.name}
                                                </Link>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
                <hr className={styles['footer-divider']} />
                <div className={styles['footer-bottom']}>
                    <span>© 2024–{new Date().getFullYear()} Kunanon Srisuntiroj</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;