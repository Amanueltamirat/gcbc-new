import React, { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

export default function ResetPassword() {
  const { resetPassword } = useAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Extract id and token from the URL
  const id = searchParams.get('id');
  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError(t('auth.password_mismatch'));
      return;
    }
    if (!id || !token) {
      setError('Invalid reset link. Please request a new one.');
      return;
    }

    setSubmitting(true);
    setError(null);

    const result = await resetPassword(id, token, password);
    setSubmitting(false);

    if (result.ok) {
      setSuccess(true);
      // Redirect to login after 3 seconds
      setTimeout(() => navigate('/signin'), 3000);
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="mx-auto max-w-md px-5 py-20">
      <Helmet><title>{t('auth.reset_password_title')} · Soddo Baptist Church</title></Helmet>
      <h1 className="text-3xl font-extrabold text-ink mb-8">{t('auth.reset_password_title')}</h1>

      {success ? (
        <div className="rounded-md bg-green-50 text-green-700 p-6 text-center">
          <p className="font-semibold mb-2">{t('auth.reset_success')}</p>
          <Link to="/signin" className="text-accent hover:underline font-semibold">
            {t('auth.back_to_signin')}
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          {error && (
            <p role="alert" className="rounded-md bg-accent/10 text-accent-dark text-sm px-4 py-2.5">
              {error}
            </p>
          )}
          
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-ink mb-1">{t('auth.new_password')}</label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              data-testid="reset-password"
              className="w-full rounded-md border border-border px-4 py-2.5 outline-none focus:border-accent"
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-ink mb-1">{t('auth.confirm_new_password')}</label>
            <input
              id="confirmPassword"
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              data-testid="reset-confirm-password"
              className="w-full rounded-md border border-border px-4 py-2.5 outline-none focus:border-accent"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            data-testid="reset-submit"
            className="rounded-md bg-accent px-6 py-2.5 font-semibold text-white hover:bg-accent-dark disabled:opacity-60"
          >
            {submitting ? t('auth.submitting') : t('auth.reset_password_btn')}
          </button>
        </form>
      )}
    </div>
  );
}