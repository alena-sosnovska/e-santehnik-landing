'use client';

import Link from 'next/link';
import styles from './BurgerMenu.module.css';
import { useEffect } from 'react';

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

const mobileNavigation = [
  { label: 'Наші послуги', href: '#services' },
  { label: 'Питання-відповіді', href: '#faq' },
  { label: 'Фото', href: '#gallery' },
  { label: 'Відгуки', href: '#reviews' },
];

type BurgerMenuProps = {
  isMenuOpen: boolean;
  onClose: () => void;
};

export default function BurgerMenu({ isMenuOpen, onClose }: BurgerMenuProps) {
    useEffect(() => {
      if (!isMenuOpen) return;

      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape') onClose();
      };

      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleEscape);

      return () => {
        document.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = '';
      };
    }, [isMenuOpen, onClose]);

  return (
    <div
      className={styles.mobileMenu}
      role="presentation"
      onMouseDown={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={styles.mobileMenuPanel}
        role="dialog"
        aria-modal="true"
        aria-label="Мобільне меню"
      >
        <button
          className={styles.closeMenu}
          type="button"
          aria-label="Закрити меню"
          onClick={onClose}
        >
          <svg className={styles.closeMenuIcon} aria-hidden="true">
            <use href="/icon/symbol-defs.svg#icon-cancel" />
          </svg>
        </button>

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
            <Link href={href} key={href} onClick={onClose}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
