'use client';

import Link from 'next/link';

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
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <Link href="/" className="footer-logo-text">
                            Pinyin Converter
                        </Link>
                        <p className="footer-tagline">
                            Convert Chinese characters to Pinyin instantly.
                        </p>
                    </div>
                    <div className="footer-columns">
                        {footerColumns.map((column, index) => (
                            <div key={index} className="footer-col">
                                <p className="footer-col-title">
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
                <hr className="footer-divider" />
                <div className="footer-bottom">
                    <span>© 2024–{new Date().getFullYear()} Kunanon Srisuntiroj</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;