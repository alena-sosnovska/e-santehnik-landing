import type { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'hero';
};

export default function Button({
  children,
  className,
  variant = 'default',
  ...props
}: ButtonProps) {
  const classes = [styles.button, variant === 'hero' && styles.hero, className]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

