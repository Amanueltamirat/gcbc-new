import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

function navClass({ isActive }) {
  // Added whitespace-nowrap to stop text from wrapping to a second line
  return `text-base lg:text-[17px] font-medium px-1.5 py-2 border-b-2 transition-colors whitespace-nowrap ${
    isActive ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'
  }`;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, isMember, isAdmin, signOut, pendingUsers } = useAuth();
  const { t, i18n } = useTranslation();

  const pendingCount = pendingUsers?.length || 0;
  const currentLang = i18n.language || 'en';

  const toggleLanguage = () => {
    i18n.changeLanguage(currentLang === 'en' ? 'am' : 'en');
  };

  const LINKS = [
    { to: '/sermons', label: t('nav.sermons') },
    { to: '/articles', label: t('nav.articles') },
    { to: '/books', label: t('nav.books') },
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
  ];

  return (
    <header className="sticky top-0 z-40 bg-paper border-b border-border">
      {/* Reverted to your original max-w-content */}
      <div className="mx-auto max-w-content px-5 sm:px-8 h-24 flex items-center justify-between gap-2">
        <Link to={'/'} className='h-full shrink-0 flex items-center'>
          <img src="/logo.jpg" alt="GCBC-logo" className='h-24' />
        </Link>

        {/* Reverted to lg:flex so it stays on laptops/tablets */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-4 flex-nowrap">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={navClass}>
              {l.label}
            </NavLink>
          ))}
          {isMember && (
            <NavLink to="/members" className={navClass} data-testid="nav-members">
              {t('nav.members')}
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin/members" className={navClass} data-testid="nav-manage-members">
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                {t('nav.manage_members')}
                {pendingCount > 0 && (
                  <span className="grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-white">
                    {pendingCount}
                  </span>
                )}
              </span>
            </NavLink>
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            onClick={toggleLanguage}
            data-testid="lang-toggle-desktop"
            className="flex items-center gap-1.5 cursor-pointer rounded-md border border-border px-2.5 py-1.5 text-sm font-medium text-ink hover:bg-paper-2 whitespace-nowrap"
          >
            <Globe size={15} />
            {currentLang === 'en' ? 'አማርኛ' : 'English'}
          </button>

          {user ? (
            <>
              <span className="text-base text-muted whitespace-nowrap">{user.name}</span>
              <button
                onClick={signOut}
                data-testid="nav-signout-desktop"
                className="cursor-pointer rounded-md border border-border px-3 py-1.5 text-sm font-medium text-ink hover:bg-paper-2 whitespace-nowrap"
              >
                {t('nav.sign_out')}
              </button>
            </>
          ) : (
            <>
              <Link to="/signin" data-testid="nav-signin-desktop" className="text-sm font-medium text-ink hover:text-accent whitespace-nowrap">
                {t('nav.sign_in')}
              </Link>
              <Link
                to="/signup"
                className="rounded-md bg-accent px-4 py-1.5 text-sm font-semibold text-white hover:bg-accent-dark whitespace-nowrap"
              >
                {t('nav.sign_up')}
              </Link>
            </>
          )}
        </div>

        {/* MOBILE ACTIONS: Language toggle + Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleLanguage}
            data-testid="lang-toggle-mobile-header"
            aria-label="Toggle language"
            className="flex items-center gap-1 rounded-md border border-border px-2 py-1.5 text-xs font-semibold text-ink hover:bg-paper-2 whitespace-nowrap"
          >
            <Globe size={14} />
            {currentLang === 'en' ? 'አማርኛ' : 'English'}
          </button>

          <button
            className="text-ink p-2"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {open && (
        <nav aria-label="Mobile" className="lg:hidden border-t border-border bg-paper px-5 py-4 flex flex-col gap-1 shadow-lg absolute w-full">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-md px-3 py-2.5 text-ink hover:bg-paper-2">
              {l.label}
            </NavLink>
          ))}
          {isMember && (
            <NavLink to="/members" onClick={() => setOpen(false)} className="rounded-md px-3 py-2.5 text-ink hover:bg-paper-2">
              {t('nav.members')}
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin/members" onClick={() => setOpen(false)} className="rounded-md px-3 py-2.5 text-ink hover:bg-paper-2">
              {t('nav.manage_members')} {pendingCount > 0 && `(${pendingCount})`}
            </NavLink>
          )}
          <div className="h-px bg-border my-2" />
          <button onClick={toggleLanguage} data-testid="lang-toggle-mobile" className="flex items-center gap-2 rounded-md px-3 py-2.5 text-left text-ink hover:bg-paper-2 font-semibold">
            <Globe size={18} />
            {currentLang === 'en' ? 'Switch to አማርኛ' : 'Switch to English'}
          </button>
          <div className="h-px bg-border my-2" />
          {user ? (
            <button onClick={() => { signOut(); setOpen(false); }} className="rounded-md px-3 py-2.5 text-left text-ink hover:bg-paper-2">
              {t('nav.sign_out')}
            </button>
          ) : (
            <>
              <NavLink to="/signin" onClick={() => setOpen(false)} className="rounded-md px-3 py-2.5 text-ink hover:bg-paper-2">
                {t('nav.sign_in')}
              </NavLink>
              <NavLink to="/signup" onClick={() => setOpen(false)} className="rounded-md bg-accent px-3 py-2.5 text-center font-semibold text-white">
                {t('nav.sign_up')}
              </NavLink>
            </>
          )}
        </nav>
      )}
    </header>
  );
}