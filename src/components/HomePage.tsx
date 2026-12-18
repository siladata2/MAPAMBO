import { useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  Globe,
  Headphones,
  MessageCircle,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import { BRAND_NAME } from '../data/melozenData';
import { MelozenLogo } from './MelozenLogo';

export type AppPath = 'home' | 'chat' | 'ads' | 'ai';

interface HomePageProps {
  onSelectPath: (path: Exclude<AppPath, 'home'>) => void;
  onOpenCustomerCare: () => void;
}

export function HomePage({
  onSelectPath,
  onOpenCustomerCare,
}: HomePageProps) {
  const [lang, setLang] = useState<'en' | 'sw'>('sw');

  const copy =
    lang === 'en'
      ? {
          welcome: 'Welcome',
          subtitle:
            'A platform bringing together diverse jobs, employment, and online earning opportunities.',
          badge1: 'Jobs & Careers',
          badge2: 'Online Opportunities',
          chooseTitle: 'Choose the path you want to use',
          chooseDesc:
            'Choose the path you want to work with so you can start receiving your payouts.',
          chatLabel: 'Chat Kiswahili',
          adsLabel: 'Watch Ads',
          aiLabel: 'Teach AI & Earn',
          support: 'Customer Care',
        }
      : {
          welcome: 'Karibu',
          subtitle:
            'Jukwaa linaloleta pamoja ajira mbalimbali, kazi na fursa za kujipatia kipato mtandaoni.',
          badge1: 'Ajira na Kazi',
          badge2: 'Fursa za Mtandaoni',
          chooseTitle: 'Chagua njia unayotaka kutumia',
          chooseDesc:
            'Chagua njia unayotaka kufanyia kazi ili uanze kupokea malipo yako.',
          chatLabel: 'Chati Kiswahili',
          adsLabel: 'Tazama Matangazo',
          aiLabel: 'Fundisha AI & Lipwa',
          support: 'Huduma kwa Wateja',
        };

  return (
    <div className="min-h-screen bg-[#07111e] text-slate-100">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#081523]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <MelozenLogo size="sm" />
            <span className="truncate text-lg font-extrabold tracking-tight text-[#38bdf8]">
              {BRAND_NAME}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              className="inline-flex items-center rounded-full border border-white/15 bg-[#0e1f33] p-0.5"
              role="group"
              aria-label="Language switch"
            >
              <button
                type="button"
                onClick={() => setLang('sw')}
                className={`min-h-[32px] rounded-full px-2.5 text-xs font-extrabold transition ${
                  lang === 'sw'
                    ? 'bg-[#1cd8d2] text-[#071921]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                SW
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`min-h-[32px] rounded-full px-2.5 text-xs font-extrabold transition ${
                  lang === 'en'
                    ? 'bg-[#1cd8d2] text-[#071921]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenCustomerCare}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-white/15 bg-[#0e1f33] px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-[#1cd8d2]/50 hover:text-white whitespace-nowrap"
            >
              <Sparkles className="size-3.5 text-[#38bdf8]" aria-hidden="true" />
              <span>{copy.welcome}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-xl px-4 pb-12 pt-5">
        <section className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#0d1c2e] to-[#0a1626] px-5 py-7 text-center shadow-xl">
          <div className="mx-auto flex w-fit items-center justify-center rounded-2xl border border-[#38bdf8]/30 bg-[#081320] p-3 shadow-inner">
            <MelozenLogo size="lg" />
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white">
            NOXERA<span className="text-[#38bdf8]">TECH</span>
          </h1>
          <div className="mx-auto mt-1.5 h-1 w-32 rounded-full bg-gradient-to-r from-[#38bdf8] to-[#1cd8d2]" />
          <div className="mx-auto mt-3 h-1 w-9 rounded-full bg-[#1cd8d2]" />

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-300">
            {copy.subtitle}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#12253a] px-3.5 py-2 text-xs font-semibold text-slate-200">
              <Briefcase className="size-3.5 text-[#38bdf8]" aria-hidden="true" />
              <span>{copy.badge1}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#12253a] px-3.5 py-2 text-xs font-semibold text-slate-200">
              <Globe className="size-3.5 text-[#38bdf8]" aria-hidden="true" />
              <span>{copy.badge2}</span>
            </span>
          </div>
        </section>

        <div className="relative z-10 -my-5 flex justify-center">
          <div className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-[#0ea5e9] to-[#00c48c] text-white shadow-lg ring-4 ring-[#07111e]">
            <Briefcase className="size-5" aria-hidden="true" />
          </div>
        </div>

        <section className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#0d1c2e] to-[#0a1626] px-5 pb-6 pt-8 text-center shadow-xl">
          <div className="mb-5 grid grid-cols-2 gap-3">
            <div className="h-0.5 rounded-full bg-[#38bdf8]" />
            <div className="h-0.5 rounded-full bg-[#00c48c]" />
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
            {copy.chooseTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-300">
            {copy.chooseDesc}
          </p>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={() => onSelectPath('chat')}
              className="flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#0ea5e9] via-[#14b8a6] to-[#00c48c] px-4 py-3.5 text-base font-extrabold text-white shadow-lg shadow-[#0ea5e9]/20 transition hover:brightness-105 active:scale-[0.98]"
            >
              <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
              <span>{copy.chatLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectPath('ads')}
              className="flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#10b981] to-[#059669] px-4 py-3.5 text-base font-extrabold text-white shadow-lg shadow-[#10b981]/20 transition hover:brightness-105 active:scale-[0.98]"
            >
              <PlayCircle className="size-5 shrink-0" aria-hidden="true" />
              <span>{copy.adsLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectPath('ai')}
              className="flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#00c48c] to-[#047857] px-4 py-3.5 text-base font-extrabold text-white shadow-lg shadow-[#047857]/25 transition hover:brightness-105 active:scale-[0.98]"
            >
              <Sparkles className="size-5 shrink-0" aria-hidden="true" />
              <span>{copy.aiLabel}</span>
            </button>
          </div>
        </section>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onOpenCustomerCare}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0d1c2e] px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-[#38bdf8]/50 hover:text-white active:scale-[0.98]"
          >
            <Headphones className="size-3.5 shrink-0 text-[#38bdf8]" aria-hidden="true" />
            <span>{copy.support}</span>
          </button>
        </div>
      </main>
    </div>
  );
}

interface SubpageTopBarProps {
  title: string;
  onBackHome: () => void;
  onOpenCustomerCare: () => void;
}

export function SubpageTopBar({
  title,
  onBackHome,
  onOpenCustomerCare,
}: SubpageTopBarProps) {
  return (
    <div className="sticky top-0 z-30 border-b border-white/10 bg-[#081523]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/15 bg-[#122236] px-3 py-1.5 text-xs font-bold text-white transition hover:border-[#1cd8d2]/50 hover:text-[#1cd8d2] whitespace-nowrap"
        >
          <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
          <span>Home</span>
        </button>

        <span className="truncate text-sm font-extrabold text-white">
          {BRAND_NAME} · {title}
        </span>

        <button
          type="button"
          onClick={onOpenCustomerCare}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#1cd8d2]/15 border border-[#1cd8d2]/40 px-3 py-1.5 text-xs font-bold text-[#1cd8d2] transition hover:bg-[#1cd8d2]/25 whitespace-nowrap"
        >
          <MessageCircle className="size-3.5 shrink-0" aria-hidden="true" />
          <span>Msaada</span>
        </button>
      </div>
    </div>
  );
}
