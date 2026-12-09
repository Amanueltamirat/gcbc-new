import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useContent } from '../../context/ContentContext';
import { getErrorMessage } from '../../api/client';
import { useTranslation } from 'react-i18next';

const EMPTY = { title: '', author: '', cover: '', overview: '', readUrl: '', downloadUrl: '' };

export default function BookForm({ mode }) {
  const isUpdate = mode === 'update';
  const navigate = useNavigate();
  const { id } = useParams();
  const { getById, create, update } = useContent();
  const { t } = useTranslation();

  const [fields, setFields] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isUpdate) {
      const existing = getById('books', id);
      if (existing) setFields({ ...EMPTY, ...existing });
    }
  }, [id]);

  const setField = (key) => (e) => setFields((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      if (isUpdate) {
        const updated = await update('books', id, fields);
        navigate(`/books/${updated.id}`);
      } else {
        const created = await create('books', fields);
        navigate(`/books/${created.id}`);
      }
    } catch (err) {
      setError(getErrorMessage(err));
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl px-5 sm:px-8 py-12">
      <Helmet><title>{isUpdate ? t('books.update_title') : t('books.new_book')}</title></Helmet>
      <h1 className="text-3xl font-extrabold text-ink mb-8">{isUpdate ? t('books.update_title') : t('books.create_title')}</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error && <p role="alert" className="rounded-md bg-accent/10 text-accent-dark text-sm px-4 py-2.5">{error}</p>}

        <Field label={t('books.field_title')} value={fields.title} onChange={setField('title')} required />
        <Field label={t('books.field_author')} value={fields.author} onChange={setField('author')} required />
        <Field label={t('books.field_cover')} value={fields.cover} onChange={setField('cover')} />
        <Field label={t('books.field_read_url')} value={fields.readUrl} onChange={setField('readUrl')} hint={t('books.field_read_hint')} />
        <Field label={t('books.field_download_url')} value={fields.downloadUrl} onChange={setField('downloadUrl')} hint={t('books.field_download_hint')} />
        <div>
          <label htmlFor="overview" className="block text-sm font-medium text-ink mb-1">{t('books.field_overview')}</label>
          <textarea id="overview" rows={5} value={fields.overview} onChange={setField('overview')} required className="w-full rounded-md border border-border px-4 py-2.5 outline-none focus:border-accent" />
        </div>
        <button type="submit" disabled={saving} className="self-start mt-2 rounded-md bg-accent px-6 py-2.5 font-semibold text-white hover:bg-accent-dark disabled:opacity-60">
          {saving ? t('common.saving') : isUpdate ? t('books.update_title') : t('books.save_book')}
        </button>
      </form>
    </div>
  );
}

function Field({ label, value, onChange, required, hint }) {
  const id = label.toLowerCase().replace(/\s+/g, '-');
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink mb-1">{label}</label>
      <input id={id} value={value} onChange={onChange} required={required} className="w-full rounded-md border border-border px-4 py-2.5 outline-none focus:border-accent" />
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}