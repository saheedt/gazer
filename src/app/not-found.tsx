import { Home, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MainLayout } from '@/components/layout/MainLayout';
import { UI } from '@/constants';
import styles from './not-found.module.scss';

export default function NotFound() {
  return (
    <MainLayout>
      <div className={styles.container}>
        <Card className={styles.notFoundCard}>
          <CardContent>
            <div className={styles.content}>
              <div className={styles.iconContainer}>
                <AlertCircle
                  size={UI.ICON_SIZES.XXXXL}
                  className={styles.icon}
                  aria-hidden="true"
                />
              </div>

              <h1 className={styles.heading}>404</h1>
              <h2 className={styles.title}>Page Not Found</h2>
              <p className={styles.description}>
                The page you're looking for doesn't exist or has been moved.
                Let's get you back on track.
              </p>

              <div className={styles.actions}>
                <Link href="/" passHref>
                  <Button
                    variant="primary"
                    icon={<Home size={UI.ICON_SIZES.MD} />}
                  >
                    Trending Repositories
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
