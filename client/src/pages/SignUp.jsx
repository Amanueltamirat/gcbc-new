import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next'; // <--- Added

export default function SignUp() {
  const { signUp } = useAuth();
  const { t } = useTranslation(); // <--- Added

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError(t('auth.password_mismatch')); // <--- Translated error
      return;
    }
    setSubmitting(true);
    setError(null);
    const result = await signUp({ name, email, password });
    setSubmitting(false);
    if (result.ok) setSubmitted(true);
    else setError(result.message);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-md px-5 py-24 text-center">
        <Helmet><title>{t('auth.registration_received')} · Soddo Baptist Church</title></Helmet>
        <CheckCircle2 className="mx-auto text-accent mb-4" size={40} />
        <h1 className="text-2xl font-extrabold text-ink mb-2" data-testid="signup-success-heading">
          {t('auth.registration_received')}
        </h1>
        <p className="text-muted mb-6">
          {t('auth.registration_desc')}
        </p>
        <Link to="/" className="text-accent hover:underline">{t('auth.back_home')}</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-5 py-20">
      <Helmet><title>{t('auth.sign_up_title')} · Soddo Baptist Church</title></Helmet>
      <h1 className="text-3xl font-extrabold text-ink mb-2">{t('auth.sign_up_title')}</h1>
      <p className="text-muted mb-8">
        {t('auth.sign_up_desc')}
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        {error && (
          <p role="alert" className="rounded-md bg-accent/10 text-accent-dark text-sm px-4 py-2.5">
            {error}
          </p>
        )}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink mb-1">{t('auth.full_name')}</label>
          <input id="name" required value={name} onChange={(e) => setName(e.target.value)} data-testid="signup-name" className="w-full rounded-md border border-border px-4 py-2.5 outline-none focus:border-accent" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink mb-1">{t('auth.email')}</label>
          <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} data-testid="signup-email" className="w-full rounded-md border border-border px-4 py-2.5 outline-none focus:border-accent" />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-ink mb-1">{t('auth.password')}</label>
          <input id="password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} data-testid="signup-password" className="w-full rounded-md border border-border px-4 py-2.5 outline-none focus:border-accent" />
        </div>
        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-ink mb-1">{t('auth.confirm_password')}</label>
          <input id="confirmPassword" type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} data-testid="signup-confirm-password" className="w-full rounded-md border border-border px-4 py-2.5 outline-none focus:border-accent" />
        </div>
        <button type="submit" disabled={submitting} data-testid="signup-submit" className="rounded-md bg-accent px-6 py-2.5 font-semibold text-white hover:bg-accent-dark disabled:opacity-60">
          {submitting ? t('auth.submitting') : t('auth.request_account')}
        </button>
      </form>

      <p className="mt-6 text-sm text-muted">
        {t('auth.already_have_account')} <Link to="/signin" className="text-accent hover:underline">{t('auth.sign_in_link')}</Link>
      </p>
    </div>
  );
}