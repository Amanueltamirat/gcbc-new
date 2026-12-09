import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Phone, Mail, MapPin, CheckCircle2, Navigation } from 'lucide-react';
import socialLinks from '../data/socialLinks';
import { useTranslation } from 'react-i18next';

const MAP_QUERY = '6.853674088660931,37.75918312394459';
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;

export default function Contact() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);

  const CONTACT_ITEMS = [
    { icon: Phone, label: t('contact.phone'), value: '+251 92 888 4393' },
    { icon: Mail, label: t('contact.email'), value: 'solascriptura123ere@gmail.com' },
    { icon: MapPin, label: t('contact.location'), value: t('contact.location_desc') },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <Helmet><title>{t('nav.contact')} · GCBC</title></Helmet>

      <section
        className="relative flex min-h-80 items-end bg-cover bg-center text-white"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-linear-to-t from-stone-500 via-ink/60 to-ink/10" />
        <div className="relative mx-auto max-w-content w-full px-5 sm:px-8 pb-12">
          <p className="text-accent font-semibold tracking-wide uppercase text-sm mb-3">
            {t('contact.love_to_hear')}
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-5">{t('contact.get_in_touch')}</h1>

          <div className="flex gap-3">
            {socialLinks.map(({ name, url, Icon }) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Soddo Baptist Church on ${name}`} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-accent transition-colors">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-content px-5 sm:px-8 -mt-10 relative z-10">
        <div className="grid gap-4 sm:grid-cols-3">
          {CONTACT_ITEMS.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 rounded-lg bg-paper p-5 shadow-md ring-1 ring-black/5 ">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                <Icon size={15} />
              </span>
              <div className=''>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
                <p className="font-semibold text-ink text-sm">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-content px-5 sm:px-8 py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="relative rounded-lg border border-border overflow-hidden shadow-sm group">
            <div className="aspect-4/3 sm:aspect-video">
              <iframe title={t('contact.church_name')} className="h-full w-full grayscale contrast-[1.05] group-hover:grayscale-0 group-focus-within:grayscale-0 transition-[filter] duration-500" loading="lazy" src={`https://www.google.com/maps?q=${MAP_QUERY}&z=15&output=embed`} />
            </div>

            <div className="absolute top-4 left-4 right-4 sm:right-auto sm:max-w-xs rounded-lg bg-paper/95 backdrop-blur-sm p-4 shadow-lg">
              <p className="font-semibold text-ink text-sm">{t('contact.church_name')}</p>
              <p className="text-sm text-muted mt-0.5">{t('contact.location_desc')}</p>
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
                <Navigation size={14} /> {t('contact.get_directions')}
              </a>
            </div>

            <div className="p-5 bg-paper-2">
              <p className="font-semibold text-ink">{t('contact.find_us')}</p>
              <p className="text-sm text-muted">{t('contact.sunday_time')}</p>
            </div>
          </div>

          <div className="rounded-lg border border-border p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold text-ink mb-1">{t('contact.send_message_title')}</h2>
            <p className="text-muted mb-6">{t('contact.send_message_desc')}</p>

            {submitted ? (
              <div role="status" className="flex items-start gap-3 rounded-lg bg-accent/10 p-5">
                <CheckCircle2 className="text-accent shrink-0 mt-0.5" size={22} />
                <div>
                  <p className="font-semibold text-ink">{t('contact.thank_you')}</p>
                  <p className="text-sm text-muted mt-1">{t('contact.get_back_soon')}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-ink mb-1">{t('contact.name')}</label>
                  <input id="name" name="name" required className="w-full rounded-md border border-border px-4 py-2.5 outline-none focus:border-accent" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-ink mb-1">{t('contact.email')}</label>
                  <input id="email" name="email" type="email" required className="w-full rounded-md border border-border px-4 py-2.5 outline-none focus:border-accent" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-ink mb-1">{t('contact.message')}</label>
                  <textarea id="message" name="message" rows={5} required className="w-full rounded-md border border-border px-4 py-2.5 outline-none focus:border-accent" />
                </div>
                <button type="submit" className="self-start rounded-md bg-accent px-6 py-2.5 font-semibold text-white hover:bg-accent-dark">
                  {t('contact.send_button')}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}