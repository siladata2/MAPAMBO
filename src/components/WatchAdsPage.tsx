import { useMemo, useState } from 'react';
import { CheckCircle2, Clock, Play, Youtube } from 'lucide-react';
import { formatTZS } from '../data/melozenData';
import { VIDEO_ADS, VideoAd } from '../data/watchAdsData';
import { StatsDashboard } from './StatsDashboard';
import { SupportAndReviews } from './SupportAndReviews';

interface WatchAdsPageProps {
  rewardOverride?: number;
  netProfit: number;
  balance: number;
  watchedAdIds: string[];
  onOpenWithdraw: () => void;
  onOpenHistory: () => void;
  onSelectAd: (ad: VideoAd) => void;
}

const CARD_PALETTES = [
  'from-[#0d2a47] via-[#0e3f5c] to-[#082438]',
  'from-[#0e3a38] via-[#0e564e] to-[#072926]',
  'from-[#1c2347] via-[#263466] to-[#111936]',
  'from-[#0f2f42] via-[#134e6f] to-[#092131]',
  'from-[#1b3329] via-[#19543e] to-[#0b241b]',
  'from-[#252447] via-[#32366b] to-[#141530]',
];

export function WatchAdsPage({
  rewardOverride = 0,
  netProfit,
  balance,
  watchedAdIds,
  onOpenWithdraw,
  onOpenHistory,
  onSelectAd,
}: WatchAdsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Zote');
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});

  const categories = useMemo(() => {
    const unique = Array.from(new Set(VIDEO_ADS.map((a) => a.category)));
    return ['Zote', ...unique];
  }, []);

  const filteredAds = useMemo(() => {
    if (selectedCategory === 'Zote') return VIDEO_ADS;
    return VIDEO_ADS.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <main>
      <StatsDashboard
        netProfit={netProfit}
        balance={balance}
        profitSubtitle="Mapato yote ya matangazo"
        onOpenWithdraw={onOpenWithdraw}
        onOpenHistory={onOpenHistory}
      />

      <section className="mx-auto mt-8 max-w-5xl px-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1cd8d2]">
            <Youtube className="size-4" aria-hidden="true" />
            <span>Matangazo ya Tanzania</span>
          </div>
          <h2 className="mt-1 text-xl font-extrabold text-white">
            Tazama Matangazo &amp; Lipwa
          </h2>
          <p className="mt-0.5 text-sm text-slate-300">
            Tazama matangazo ya mitandao ya simu (Vodacom, Tigo / Yas, Airtel, Halotel, TTCL) na biashara za Tanzania kwa sekunde 30 hadi dakika 1 upokee malipo papo hapo.
          </p>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[36px] shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'bg-[#1cd8d2] text-[#071921]'
                    : 'border border-white/15 bg-[#152132] text-slate-300 hover:border-[#1cd8d2]/45 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredAds.map((ad, idx) => {
            const isWatched = watchedAdIds.includes(ad.id);
            const palette = CARD_PALETTES[idx % CARD_PALETTES.length];
            const showThumb = !failedThumbs[ad.id];

            return (
              <article
                key={ad.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#152132] shadow-lg transition hover:border-[#1cd8d2]/45"
              >
                <div
                  className={`relative aspect-video w-full overflow-hidden bg-gradient-to-br ${palette} p-3.5 flex flex-col justify-between`}
                >
                  {showThumb && (
                    <img
                      src={`https://i.ytimg.com/vi/${ad.youtubeId}/hqdefault.jpg`}
                      alt={ad.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedThumbs((prev) => ({ ...prev, [ad.id]: true }))
                      }
                      className="absolute inset-0 size-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  )}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/55"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                      <span>{ad.category}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-bold text-[#1cd8d2] backdrop-blur-sm tabular-nums">
                      <Clock className="size-3" aria-hidden="true" />
                      <span>{ad.durationLabel}</span>
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                    <button
                      type="button"
                      onClick={() => onSelectAd(ad)}
                      aria-label={`Tazama ${ad.title}`}
                      className="grid size-14 place-items-center rounded-full bg-[#00c48c] text-[#042219] shadow-xl shadow-black/50 ring-4 ring-black/25 transition hover:scale-105 active:scale-95"
                    >
                      <Play className="size-6 fill-current translate-x-0.5" />
                    </button>
                    <span className="mt-1.5 rounded-md bg-black/55 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/95 backdrop-blur-sm">
                      {ad.sponsor}
                    </span>
                  </div>

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="rounded-lg bg-black/70 px-2.5 py-1 text-xs font-extrabold text-[#00c48c] backdrop-blur-sm tabular-nums">
                      +{formatTZS(rewardOverride > 0 ? rewardOverride : ad.reward)}
                    </span>
                    {isWatched && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#00c48c]/25 border border-[#00c48c]/60 px-2.5 py-0.5 text-[11px] font-bold text-[#6ef7c8] backdrop-blur-sm">
                        <CheckCircle2 className="size-3" aria-hidden="true" />
                        <span>Imetazamwa</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="text-sm font-extrabold leading-snug text-white">
                      {ad.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {ad.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectAd(ad)}
                    className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#19c2d8] to-[#00c48c] px-4 py-2.5 text-sm font-extrabold text-[#042219] shadow-md transition hover:brightness-105 active:scale-95"
                  >
                    <Play className="size-4 fill-current" aria-hidden="true" />
                    <span>
                      {isWatched
                        ? `Tazama Tena — ${formatTZS(rewardOverride > 0 ? rewardOverride : ad.reward)}`
                        : `Tazama Video — ${formatTZS(rewardOverride > 0 ? rewardOverride : ad.reward)}`}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <SupportAndReviews />
    </main>
  );
}
