import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useContent } from '../../context/ContentContext';
import { getErrorMessage } from '../../api/client';
import { PLACEHOLDER_YOUTUBE_ID } from '../../data/sermons';
import { useTranslation } from 'react-i18next'; // <--- Added

const EMPTY = { title: '', preacher: '', series: '', scripture: '', youtubeId: '', description: '' };

export default function SermonForm({ mode }) {
  const { t } = useTranslation(); // <--- Added
  const isUpdate = mode === 'update';
  const navigate = useNavigate();
  const { id } = useParams();
  const { getById, create, update } = useContent();

  const [fields, setFields] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isUpdate) {
      const existing = getById('sermons', id);
      if (existing) setFields({ ...EMPTY, ...existing });
    }
  }, [id]);

  const setField = (key) => (e) => setFields((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const payload = { ...fields, youtubeId: fields.youtubeId || PLACEHOLDER_YOUTUBE_ID };
    try {
      if (isUpdate) {
        const updated = await update('sermons', id, payload);
        navigate(`/sermons/${updated.id}`);
      } else {
        const created = await create('sermons', payload);
        navigate(`/sermons/${created.id}`);
      }
    } catch (err) {
      setError(getErrorMessage(err));
      setSaving(false);
    }
  };

  // Notice how the placeholders use the 't' function
  const FIELDS = [
    ['title', t('sermons.sermon_title')],
    ['preacher', t('sermons.preacher')],
    ['series', t('sermons.series')],
    ['scripture', t('sermons.scripture')],
    ['youtubeId', t('sermons.youtube_id')],
  ];

  return (
    <div className="mx-auto max-w-xl px-5 sm:px-8 py-12">
      <Helmet><title>{isUpdate ? t('sermons.update_title') : t('sermons.create_title')}</title></Helmet>
      <h1 className="text-3xl font-extrabold text-ink mb-8">
        {isUpdate ? t('sermons.update_title') : t('sermons.create_title')}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error && <p role="alert" className="rounded-md bg-accent/10 text-accent-dark text-sm px-4 py-2.5">{error}</p>}

        {FIELDS.map(([key, placeholder]) => (
          <input
            key={key}
            value={fields[key]}
            onChange={setField(key)}
            placeholder={placeholder}
            required={key === 'title' || key === 'preacher'}
            data-testid={`sermon-input-${key}`}
            className="rounded-md border border-border px-4 py-3 text-ink outline-none focus:border-accent"
          />
        ))}

        <textarea
          value={fields.description}
          onChange={setField('description')}
          placeholder={t('sermons.description')}
          rows={4}
          data-testid="sermon-input-description"
          className="rounded-md border border-border px-4 py-3 text-ink outline-none focus:border-accent"
        />

        <button type="submit" disabled={saving} data-testid="sermon-submit" className="self-start mt-2 rounded-md bg-accent px-6 py-2.5 font-semibold text-white hover:bg-accent-dark disabled:opacity-60">
          {saving ? t('common.saving') : isUpdate ? t('sermons.update_button') : t('sermons.create_button')}
        </button>
      </form>
    </div>
  );
}