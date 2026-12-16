import React from 'react';
import { useTranslation } from 'react-i18next';

export default function Spinner({ size = 'md', label, className = '' }) {
  const { t } = useTranslation();

  const px = { sm: 20, md: 32, lg: 48 }[size] || 32;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-2 ${className}`}
    >
      <style>{`@keyframes gcbc-spin { to { transform: rotate(360deg); } }`}</style>
      <svg
        width={px}
        height={px}
        viewBox="0 0 24 24"
        fill="none"
        style={{ animation: 'gcbc-spin 0.9s linear infinite' }}
        className="text-accent"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.2" />
        <path
          d="M22 12a10 10 0 0 1-10 10"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-sm font-medium text-muted">
        {label ?? t('common.loading')}
      </span>
    </div>
  );
}