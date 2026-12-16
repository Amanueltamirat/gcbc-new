import React from 'react';
import { useTranslation } from 'react-i18next';

export default function Spinner({ size = 'md', label, className = '' }) {
  const { t } = useTranslation();

  const dims =
    {
      sm: 'h-5 w-5 border-2',
      md: 'h-8 w-8 border-[3px]',
      lg: 'h-12 w-12 border-4',
    }[size] || 'h-8 w-8 border-[3px]';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 ${className}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block animate-spin rounded-full border-border border-t-accent ${dims}`}
      />
      <span className="text-sm font-medium text-muted">
        {label ?? t('common.loading')}
      </span>
    </div>
  );
}