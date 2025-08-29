'use client';

import { Header } from '../Header';
import { Footer } from '../Footer';
import styles from './MainLayout.module.scss';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className={styles.layout}>
      <a href="#main-content" className="sr-only">
        Skip to main content
      </a>
      <Header />
      <main className={styles.main} id="main-content" tabIndex={-1}>
        <div className="container">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
