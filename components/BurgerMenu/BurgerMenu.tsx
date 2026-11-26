'use client';

import Link from 'next/link';
import styles from './BurgerMenu.module.css';

const socialLinks = [
  { name: 'Viber', href: 'viber://chat?number=%2B380974614447', icon: 'icon-viber' },
  { name: 'Telegram', href: 'https://t.me/', icon: 'icon-telegram' },
];

const mobileNavigation = [
  { label: 'Наші послуги', href: '#services' },
  { label: 'Питання-відповіді', href: '#faq' },
  { label: 'Фото', href: '#gallery' },
  { label: 'Відгуки', href: '#reviews' },
];

type BurgerMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function BurgerMenu({ isOpen, onClose }: BurgerMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      className={styles.mobileMenu}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={styles.mobileMenuPanel} role="dialog" aria-modal="true" aria-label="Мобільне меню">
        <div className={styles.mobileMenuHeader}>
          <Link className={styles.mobileMenuLogo} href="/" aria-label="Е-Сантехник — на главную">
            Е-САНТЕХНіК
          </Link>
          <button className={styles.closeMenu} type="button" aria-label="Закрити меню" onClick={onClose}>
            <svg aria-hidden="true">
              <use href="/icon/symbol-defs.svg#icon-cancel" />
            </svg>
          </button>
        </div>

        <div className={styles.mobileMenuContacts}>
          <a className={styles.mobileMenuPhone} href="tel:+380974614447">
            +38 097 461 44 47
          </a>
          <div className={styles.mobileMenuSocials}>
            {socialLinks.map(({ name, href, icon }) => (
              <a
                className={styles.mobileMenuSocialLink}
                href={href}
                key={name}
                aria-label={name}
                target={name === 'Telegram' ? '_blank' : undefined}
                rel={name === 'Telegram' ? 'noreferrer' : undefined}
              >
                <svg aria-hidden="true">
                  <use href={`/icon/symbol-defs.svg#${icon}`} />
                </svg>
                <span>{name}</span>
              </a>
            ))}
          </div>
        </div>

        <nav className={styles.mobileNavigation} aria-label="Мобільна навігація">
          {mobileNavigation.map(({ label, href }) => (
            <a href={href} key={href} onClick={onClose}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}