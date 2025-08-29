'use client';

import { Copyright } from 'lucide-react';
import { UI } from '@/constants';
import styles from './Footer.module.scss';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          <p className={styles.copyright}>
            <Copyright size={UI.ICON_SIZES.MD} />
            <span>{new Date().getFullYear()} Gazer</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
