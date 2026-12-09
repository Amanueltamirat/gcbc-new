import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import leadership from '../data/leadership';
import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();

  const SECTIONS = [
    { id: 'mission', label: t('about.mission') },
    { id: 'history', label: t('about.history') },
    { id: 'doctrine', label: t('about.doctrine') },
    { id: 'leadership', label: t('about.leadership') },
  ];

  return (
    <div>
      <Helmet><title>{t('nav.about')} · GCBC</title></Helmet>

      <section
        className="relative flex min-h-80 items-end bg-cover bg-center text-white"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1543429257-6ac2fda07f61?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-linear-to-t from-stone-400 via-ink/60 to-ink/20" />
        <div className="relative mx-auto max-w-content w-full px-5 sm:px-8 pb-14">
          <p className="text-amber-700 font-semibold tracking-wide uppercase text-sm mb-3">
            {t('about.hero_location')}
          </p>
          <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight">
            {t('about.welcome_title', { church: 'Grace Community Baptist' })}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/80 italic">
            {t('about.hero_desc')}
          </p>
        </div>
      </section>

      <nav aria-label="About sections" className="sticky top-16 z-30 border-b border-border bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto max-w-content px-5 sm:px-8 flex gap-2 overflow-x-auto no-scrollbar py-3">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="shrink-0 rounded-full border border-border px-4 py-1.5 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors">
              {s.label}
            </a>
          ))}
        </div>
      </nav>

      <Section id="mission" eyebrow={t('about.why_gather')} title={t('about.our_mission')}>
        <p className="text-lg text-ink/80 leading-relaxed max-w-2xl">
          {t('about.mission_text')}
        </p>
      </Section>

      <Section id="history" eyebrow={t('about.where_from')} title={t('about.our_history')} alt>
        <p className="text-ink/80 leading-relaxed max-w-2xl mb-4">
          {t('about.history_p1')}
        </p>
        <p className="text-ink/80 leading-relaxed max-w-2xl">
          {t('about.history_p2')}
        </p>
      </Section>

      <Section id="doctrine" eyebrow={t('about.what_believe')} title={t('about.doctrinal_statement')}>
        <p className="text-ink/80 leading-relaxed max-w-2xl">
          {t('about.doctrine_text')}
        </p>
      </Section>

      <Section class='leadership' id="leadership" eyebrow={t('about.who_leads')} title={t('about.leadership')} alt>
        <div className="grid gap-6 sm:grid-cols-3 max-w-3xl">
          {leadership.map((person) => (
            <div key={person.name} className="text-center">
              <img src={person.photo} alt="" className="mx-auto h-32 w-32 rounded-full object-cover ring-1 ring-black/5" />
              <p className="mt-4 font-bold text-ink">{person.name}</p>
              <p className="text-sm text-muted">{person.title}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-content px-5 sm:px-8 py-16 text-center">
          <h2 className="text-3xl font-extrabold mb-3">{t('about.join_sunday')}</h2>
          <p className="text-white/70 mb-6">{t('about.join_desc')}</p>
          <Link to="/contact" className="inline-block rounded-md bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-dark">
            {t('about.get_directions')}
          </Link>
        </div>
      </section>
    </div>
  );
}

function Section({ id, eyebrow, title, alt, children }) {
  return (
    <section id={id} className={`scroll-mt-32 ${alt ? 'bg-paper-2' : 'bg-paper'}`}>
      <div className="mx-auto max-w-content px-5 sm:px-8 py-16">
        <p className="text-accent text-sm font-semibold uppercase tracking-wide mb-2">{eyebrow}</p>
        <h2 className="text-3xl font-extrabold text-ink mb-6">{title}</h2>
        {children}
      </div>
    </section>
  );
}