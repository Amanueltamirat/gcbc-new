import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { PlayCircle, Plus } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { useAuth } from '../../context/AuthContext';
import { PLACEHOLDER_YOUTUBE_ID } from '../../data/sermons';
import { useTranslation } from 'react-i18next';
import Spinner from '../../components/Spinner';

export default function SermonsList() {
  const { sermons, loading } = useContent();
  const { isAdmin } = useAuth();
  const { t } = useTranslation();

  return (
    <div>
      <Helmet><title>{t('sermons.title')} · GCBC</title></Helmet>

      <section
        className="relative flex min-h-[320px] items-end bg-cover bg-center text-white"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1438032005730-c779502df39b?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div className="relative mx-auto max-w-content w-full px-5 sm:px-8 pb-12 flex items-end justify-between gap-4 flex-wrap">
          <div>
            <p className="text-accent font-semibold tracking-wide uppercase text-sm mb-3">
              {t('sermons.audio_video')}
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold">{t('sermons.title')}</h1>
            <p className="mt-2 text-white/80 max-w-md">
              {t('sermons.hero_desc')}
            </p>
          </div>
          {isAdmin && (
            <Link to="/sermons/new" className="flex items-center gap-1.5 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark">
              <Plus size={16} /> {t('sermons.new_sermon')}
            </Link>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-content px-5 sm:px-8 py-12">
        {loading?.sermons ? (
          <div className="py-16 flex justify-center">
            <Spinner size="md" />
          </div>
        ) : sermons.length === 0 ? (
          <p className="text-muted">{t('sermons.no_sermons')}</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sermons.map((sermon) => {
              const hasVideo = sermon.youtubeId !== PLACEHOLDER_YOUTUBE_ID;
              return (
                <Link key={sermon.id} to={`/sermons/${sermon.id}`} className="group rounded-lg overflow-hidden border border-border hover:shadow-md transition-shadow">
                  <div className="relative aspect-video bg-ink flex items-center justify-center">
                    {hasVideo ? (
                      <img src={`https://img.youtube.com/vi/${sermon.youtubeId}/hqdefault.jpg`} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <span className="text-white/50 text-sm">{t('sermons.video_soon')}</span>
                    )}
                    <PlayCircle className="absolute text-white opacity-0 group-hover:opacity-100 transition-opacity" size={44} />
                  </div>
                  <div className="p-4">
                    <p className="text-accent text-xs font-semibold uppercase">{sermon.series}</p>
                    <h3 className="font-bold text-ink mt-1 leading-snug">{sermon.title}</h3>
                    <p className="text-sm text-muted mt-1">{sermon.preacher} · {sermon.date}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}