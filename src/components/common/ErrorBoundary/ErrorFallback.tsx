'use client';

import { AlertTriangle, Home, RefreshCw } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { UI } from '@/constants';
import { generateComponentId } from '@/utils/id';
import styles from './ErrorBoundary.module.scss';

interface ErrorFallbackProps {
  error: Error;
  resetError: () => void;
  level?: 'app' | 'feature' | 'component';
}

export function ErrorFallback({
  error,
  resetError,
  level = 'component',
}: ErrorFallbackProps) {
  const getErrorMessage = () => {
    switch (level) {
      case 'app':
        return {
          title: 'Application Error',
          description:
            'Something went wrong with the application. Please try refreshing the page.',
        };
      case 'feature':
        return {
          title: 'Feature Unavailable',
          description:
            'This section is temporarily unavailable. Please try again.',
        };
      case 'component':
        return {
          title: 'Content Error',
          description: 'Unable to load this content. Please try again.',
        };
      default:
        return {
          title: 'Something went wrong',
          description: 'An unexpected error occurred.',
        };
    }
  };

  const { title, description } = getErrorMessage();
  const errorId = generateComponentId('error-boundary');

  const handleGoHome = () => {
    window.location.href = '/';
  };

  return (
    <div className={styles.container} role="alert" aria-live="assertive">
      <Card className={styles.errorCard}>
        <CardContent>
          <div className={styles.content}>
            <AlertTriangle
              size={UI.ICON_SIZES.XXXL}
              className={styles.icon}
              aria-hidden="true"
            />
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.description} id={errorId}>
              {description}
            </p>

            {process.env.NODE_ENV === 'development' && (
              <details className={styles.errorDetails}>
                <summary className={styles.errorSummary}>Error Details</summary>
                <pre className={styles.errorMessage}>{error.message}</pre>
                {error.stack && (
                  <pre className={styles.errorStack}>{error.stack}</pre>
                )}
              </details>
            )}

            <div className={styles.actions}>
              <Button
                onClick={resetError}
                variant="primary"
                icon={<RefreshCw size={UI.ICON_SIZES.MD} />}
                aria-describedby={errorId}
              >
                Try Again
              </Button>

              {level === 'app' && (
                <Button
                  onClick={handleGoHome}
                  variant="secondary"
                  icon={<Home size={UI.ICON_SIZES.MD} />}
                >
                  Go Home
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
