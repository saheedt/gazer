'use client';

import { Github, Star } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useStarredCount } from '@/hooks/useStarredRepositories';
import { UI } from '@/constants';
import styles from './Header.module.scss';

const ThemeToggle = dynamic(
  () =>
    import('@/components/ui/ThemeToggle').then(mod => ({
      default: mod.ThemeToggle,
    })),
  { ssr: false }
);

export function Header() {
  const starredCount = useStarredCount();

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.brand}>
            <Github className={styles.logo} size={UI.ICON_SIZES.XXL} />
            <h1 className={styles.title}>Gazer</h1>
          </div>

          <div className={styles.actions}>
            <div className={styles.starredCount}>
              <Star size={UI.ICON_SIZES.MD} />
              <span>{starredCount} starred</span>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
