import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { PlayCircle, MapPin, Clock } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { PLACEHOLDER_YOUTUBE_ID } from '../data/sermons';
import HeroSlider from '../components/HeroSlider';
import { useTranslation } from 'react-i18next';
import Spinner from '../components/Spinner';

const HERO_IMAGES = [
  '/img1.jpg',
  '/img2.jpg',
  '/img3.jpg',
  '/img4.JPG',
  '/img5.jpg',
  '/img6.jpg',
];
const HERO_ALT_TEXTS = [
  'Congregation gathered inside the sanctuary',
  'Sunlight through the sanctuary windows',
  'Members greeting one another after service',
];

export default function Home() {
  const { t } = useTranslation();
  const { sermons, articles, loading } = useContent();
  const latestSermon = sermons[0];
  const latestArticles = articles.slice(0, 3);
  const hasRealVideo = latestSermon && latestSermon.youtubeId !== PLACEHOLDER_YOUTUBE_ID;

  return (
    <>
      <Helmet><title>GCBC</title></Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden text-white min-h-140 flex items-center">
        <HeroSlider images={HERO_IMAGES} altTexts={HERO_ALT_TEXTS} />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/70 to-ink/40 z-1" />
        <div className="relative z-10 mx-auto max-w-content px-5 sm:px-8 py-20 sm:py-28">
          <p className="text-accent font-semibold tracking-wide uppercase text-sm mb-4">
            {t('home.hero_location')}
          </p>
          <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight max-w-2xl">
            {t('home.hero_title')}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            {t('home.hero_desc')}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/about" className="rounded-md bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-dark">
              {t('home.plan_visit')}
            </Link>
            <Link to="/sermons" className="flex items-center gap-2 rounded-md border border-white/30 px-6 py-3 font-semibold text-white hover:bg-white/10">
              <PlayCircle size={20} /> {t('home.watch_sermon')}
            </Link>
          </div>
        </div>
      </section>

      {/* Service info strip */}
      <section className="bg-paper-2 border-b border-border">
        <div className="mx-auto max-w-content px-5 sm:px-8 py-6 flex flex-wrap gap-8">
          <div className="flex items-center gap-3">
            <Clock className="text-accent" size={22} />
            <div>
              <p className="font-semibold text-ink text-sm">{t('home.sunday_service')}</p>
              <p className="text-sm text-muted">{t('home.service_time')}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="text-accent" size={22} />
            <div>
              <p className="font-semibold text-ink text-sm">{t('home.location')}</p>
              <Link to="/contact" className="text-sm text-muted hover:text-accent">
                {t('home.directions')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Latest sermon */}
      {(loading?.sermons || latestSermon) && (
        <section className="mx-auto max-w-content px-5 sm:px-8 py-16">
          <h2 className="text-2xl font-extrabold text-ink mb-6">{t('home.latest_sermon')}</h2>
          {loading?.sermons ? (
            <div className="py-16 flex justify-center">
              <Spinner size="md" />
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 items-center">
              <div className="aspect-video rounded-lg overflow-hidden bg-ink">
                {hasRealVideo ? (
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube.com/embed/${latestSermon.youtubeId}`}
                    title={latestSermon.title}
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-white/60 text-sm">
                    {t('home.video_soon')}
                  </div>
                )}
              </div>
              <div>
                <p className="text-accent text-sm font-semibold">{latestSermon.series}</p>
                <h3 className="text-2xl font-bold text-ink mt-1">{latestSermon.title}</h3>
                {/* Clamped to 3 lines — full description lives on /sermons/:id */}
                <p className="text-muted mt-2 line-clamp-3">{latestSermon.description}</p>
                <p className="text-sm text-muted mt-3">
                  {latestSermon.preacher} · {latestSermon.scripture}
                </p>
                <Link to={`/sermons/${latestSermon.id}`} className="inline-block mt-4 font-semibold text-accent hover:underline">
                  {t('home.watch_full')}
                </Link>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Latest articles */}
      <section className="bg-paper-2 border-t border-border">
        <div className="mx-auto max-w-content px-5 sm:px-8 py-16">
          <div className="flex items-end justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-ink">{t('home.recent_articles')}</h2>
            <Link to="/articles" className="text-sm font-semibold text-accent hover:underline">
              {t('home.view_all')}
            </Link>
          </div>
          {loading?.articles ? (
            <div className="py-16 flex justify-center">
              <Spinner size="md" />
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-3">
              {latestArticles?.map((article) => (
                <Link
                  key={article.id}
                  to={`/articles/${article.id}`}
                  className="group rounded-lg bg-paper overflow-hidden border border-border hover:shadow-md transition-shadow"
                >
                  <img src={article.image} alt="" className="h-40 w-full object-cover transition-all hover:scale-105" />
                  <div className="p-4">
                    <h3 className="font-bold text-ink leading-snug group-hover:text-accent">{article.title}</h3>
                    <p className="mt-1 text-sm text-muted line-clamp-2">{article.excerpt}</p>
                    <span className="mt-3 inline-block text-sm font-semibold text-accent group-hover:underline">
                      {t('common.read_more')} →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}