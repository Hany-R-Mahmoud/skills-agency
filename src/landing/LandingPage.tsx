"use client";
import Image from "next/image";
import Link from "next/link";
import { ThemeIconToggle } from './ThemeIconToggle';


import { useEffect, useState, useSyncExternalStore } from 'react';
import { getDocumentTheme, resolveTheme, setTheme, subscribeToTheme } from '@/lib/theme';
import content from './landing-content.json';
import { LandingSections } from './LandingSections';
import './landing-page.css';

const { copy, images } = content;
export const landingTitle = copy.ar.name + ' | ' + copy.en.name;
export const landingDescription = copy.en.intro;
export const landingOrigin = 'https://skills-agency.vercel.app/';

export function LandingPage() {
  const [locale, setLocaleState] = useState<'ar' | 'en'>('en');
  useEffect(() => {
    const refresh = () => { try { setLocaleState(localStorage.getItem('agency.landing-language') === 'ar' ? 'ar' : 'en'); } catch {} };
    refresh();
    const onStorage = (e: StorageEvent) => { if (e.key === 'agency.landing-language' || e.key === null) refresh(); };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);
  function setLocale(value: 'ar' | 'en') {
    setLocaleState(value);
    try { localStorage.setItem('agency.landing-language', value); } catch {}
  }
  const theme = useSyncExternalStore(subscribeToTheme, () => getDocumentTheme() ?? resolveTheme(), () => 'dark' as const);
  const text = copy[locale];
  const arabic = locale === 'ar';
  return (
    <div className="product-landing" lang={locale} dir={arabic ? 'rtl' : 'ltr'}>
      <header className="product-landing__header">
        <Link href="/" className="product-landing__brand"><Image src="/icons/skills-agency-192.png" width={42} height={42} alt="" unoptimized />{text.name}</Link>
        <button type="button" lang={arabic ? 'en' : 'ar'} onClick={() => setLocale(arabic ? 'en' : 'ar')}>{arabic ? 'English' : 'العربية'}</button>
        <ThemeIconToggle theme={theme} onChange={setTheme} arabic={arabic} />
      </header>
      <main>
        <section className="product-landing__hero">
          <picture>
            {'portrait' in images && <source media="(max-width: 640px)" srcSet={String(images.portrait)} />}
            <img src={images.wide} alt="" fetchPriority="high" />
          </picture>
          <div className="product-landing__intro">
            <h1>{text.head}</h1><p>{text.intro}</p><p>{arabic ? 'الدليل العام متاح من غير حساب، وواجهة الوكالة بالإنجليزي. الأمثلة للتوضيح، مش تنفيذ تلقائي للمهام.' : 'The public directory needs no account. Its interface is in English. Examples illustrate routing, not automatic task execution.'}</p>
            <div className="product-landing__actions">

              <Link className="product-landing__primary" href="/app">{text.cta}</Link>
            </div>
          </div>
        </section>
        <LandingSections arabic={arabic} />
        <nav aria-label={arabic ? 'عن الموقع' : 'Site information'} className="agency-info-links">
          <Link href="/about">{arabic ? 'عن الدليل واستخدام الحزم' : 'About the directory and pack setup'}</Link>
          <Link href="/privacy">{arabic ? 'الخصوصية' : 'Privacy'}</Link>
        </nav>
      </main>
    </div>
  );
}
