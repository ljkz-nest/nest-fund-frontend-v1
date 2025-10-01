'use client';
import { createContext, useContext, useMemo, useState } from 'react';

export type Locale = 'en' | 'ja';

type Messages = {
  brand: string;
  nav: {
    opportunities: string;
    how: string;
    impact: string;
    about: string;
    login: string;
    signup: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  kpis: {
    portfolio: string;
    invested: string;
    est: string;
    earnings: string;
  };
  pages: {
    dashboard: string;
    browse: string;
    fx: string;
  };
};

const dict: Record<Locale, Messages> = {
  en: {
    brand: 'Nest Fund',
    nav: { opportunities: 'Opportunities', how: 'How It Works', impact: 'Our Impact', about: 'About Us', login: 'Log In', signup: 'Sign Up' },
    hero: { title: 'Invest in Homes, Empower Families.', subtitle: 'Invest in vetted mortgage opportunities in emerging markets. Earn competitive returns and make a difference.', cta: 'Explore Investments' },
    kpis: { portfolio: 'Portfolio Value', invested: 'Total Invested', est: 'Estimated Annual Return', earnings: 'Lifetime Earnings' },
    pages: { dashboard: 'Dashboard', browse: 'Browse Opportunities', fx: 'Foreign Exchange (FX) Hedging' }
  },
  ja: {
    brand: 'Nest Fund',
    nav: { opportunities: '投資案件', how: '仕組み', impact: '社会的インパクト', about: '企業情報', login: 'ログイン', signup: '新規登録' },
    hero: { title: '住まいに投資し、家族を支える。', subtitle: '新興国の厳選されたモーゲージに投資。魅力的な利回りと社会的意義の両立を。', cta: '投資案件を見る' },
    kpis: { portfolio: 'ポートフォリオ評価額', invested: '累計投資額', est: '想定年間利回り', earnings: '累計収益' },
    pages: { dashboard: 'ダッシュボード', browse: '案件を探す', fx: '為替ヘッジ' }
  }
};

const I18nCtx = createContext<{ t: Messages; locale: Locale; setLocale: (l: Locale) => void } | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');
  const t = useMemo(() => dict[locale], [locale]);
  return <I18nCtx.Provider value={{ t, locale, setLocale }}>{children}</I18nCtx.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nCtx);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}