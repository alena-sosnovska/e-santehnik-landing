'use client';

import { useEffect } from 'react';
import Button from '../UI/Button/Button';
import styles from './ModalForm.module.css';

interface ModalFormProps {
  onClose: () => void;
}

export default function ModalForm({ onClose }: ModalFormProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
      role="presentation"
    >
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className={styles.closeButton}
          type="button"
          onClick={onClose}
          aria-label="Закрити форму"
        >
          <svg className={styles.closeIcon} aria-hidden="true">
            <use href="/icon/symbol-defs.svg#icon-cancel" />
          </svg>
        </button>

        <h2 className={styles.title} id="modal-title">
          ЗАЛИШИТИ ЗАЯВКУ
        </h2>
        <p className={styles.description}>
          Заповніть форму, і ми зв’яжемося з вами
        </p>

        <form className={styles.form}>
          <label className={styles.field}>
            <span>Ім’я</span>
            <input
              autoComplete="name"
              autoFocus
              name="name"
              placeholder="Ваше ім’я"
              required
              type="text"
            />
          </label>

          <label className={styles.field}>
            <span>Номер телефону</span>
            <input
              autoComplete="tel"
              name="phone"
              placeholder="+38 (___) ___ __ __"
              required
              type="tel"
            />
          </label>

          <label className={styles.field}>
            <span>Які послуги вас цікавлять?</span>
            <textarea
              maxLength={150}
              name="serviceDescription"
              placeholder="Опишіть, що потрібно зробити"
              rows={4}
            />
            <span className={styles.characterLimit}>До 150 символів</span>
          </label>

          <Button className={styles.submitButton} type="button">
            ЗАЛИШИТИ ЗАЯВКУ
          </Button>
        </form>
      </section>
    </div>
  );
}
