import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

export default function ForgotPassword() {
  const { forgotPassword } = useAuth();
  const { t } = useTranslation();

  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setMessage(null);

    const result = await forgotPassword(email);
    setSubmitting(false);

    if (result.ok) {
      setMessage(result.message);
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="mx-auto max-w-md px-5 py-20">
      <Helmet><title>{t('auth.forgot_password_title')} · Soddo Baptist Church</title></Helmet>
      <h1 className="text-3xl font-extrabold text-ink mb-2">{t('auth.forgot_password_title')}</h1>
      <p className="text-muted mb-8">{t('auth.forgot_password_desc')}</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        {error && (
          <p role="alert" className="rounded-md bg-accent/10 text-accent-dark text-sm px-4 py-2.5">
            {error}
          </p>
        )}
        {message && (
          <p className="rounded-md bg-green-50 text-green-700 text-sm px-4 py-2.5">
            {message}
          </p>
        )}

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink mb-1">{t('auth.email')}</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            data-testid="forgot-email"
            className="w-full rounded-md border border-border px-4 py-2.5 outline-none focus:border-accent"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          data-testid="forgot-submit"
          className="rounded-md bg-accent px-6 py-2.5 font-semibold text-white hover:bg-accent-dark disabled:opacity-60"
        >
          {submitting ? t('auth.sending') : t('auth.send_reset_link')}
        </button>
      </form>

      <p className="mt-6 text-sm text-muted flex flex-col gap-1">
        <Link to="/signin" className="text-accent hover:underline">← {t('auth.back_to_signin')}</Link>
      </p>
    </div>
  );
}