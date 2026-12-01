'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';
import BurgerMenu from '../BurgerMenu/BurgerMenu';

const viberNumber = process.env.NEXT_PUBLIC_VIBER_NUMBER;
const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_URL;
const socialLinks = [
  {
    name: 'Viber',
    href: `viber://chat?number=${encodeURIComponent(viberNumber ?? '')}`,
    icon: 'icon-viber',
  },
  {
    name: 'Telegram',
    href: telegramUrl ?? '',
    icon: 'icon-telegram',
  },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <button
          className={styles.burger}
          type="button"
          aria-label="Відкрити меню"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(true)}
        >
          <span />
          <span />
          <span />
        </button>

        <Link className={styles.logo} href="/" aria-label="Е-Сантехник — на главную">
          Е-САНТЕХНіК
        </Link>

        <div className={styles.contacts}>
          <a className={styles.phone} href="tel:+380974614447">
            +38 097 461 44 47
          </a>

          <div className={styles.socials}>
            {socialLinks.map(({ name, href, icon }) => (
              <a
                className={styles.socialLink}
                href={href}
                key={name}
                aria-label={name}
                target={name === 'Telegram' ? '_blank' : undefined}
                rel={name === 'Telegram' ? 'noreferrer' : undefined}
              >
                <svg aria-hidden="true">
                  <use href={`/icon/symbol-defs.svg#${icon}`} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {isMenuOpen && <BurgerMenu isMenuOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />}
    </header>
  );
}
