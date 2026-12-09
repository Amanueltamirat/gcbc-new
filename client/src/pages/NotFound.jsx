import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-5">
      <h1 className="text-6xl font-extrabold text-accent mb-4">404</h1>
      <h2 className="text-3xl font-bold text-ink mb-4">{t('common.not_found_title')}</h2>
      <p className="text-muted mb-8 max-w-md">{t('common.not_found_desc')}</p>
      <Link 
        to="/" 
        className="rounded-md bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-dark"
      >
        {t('common.go_home')}
      </Link>
    </div>
  );
}