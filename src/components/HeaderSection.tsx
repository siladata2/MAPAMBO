import { Download, MessageCircle } from 'lucide-react';
import { BRAND_NAME, BRAND_TAGLINE } from '../data/melozenData';
import { MelozenLogo } from './MelozenLogo';

interface HeaderSectionProps {
  onlineCount: number;
  statusBadgeText?: string;
  onInstallClick: () => void;
  onOpenCustomerCare: () => void;
}

export function HeaderSection({
  onlineCount,
  statusBadgeText,
  onInstallClick,
  onOpenCustomerCare,
}: HeaderSectionProps) {
  return (
    <header className="px-4 pt-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center justify-center">
          <div className="flex items-center gap-3">
            <MelozenLogo size="lg" />
            <div className="text-left">
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
                {BRAND_NAME}
              </h1>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {BRAND_TAGLINE}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onInstallClick}
            className="flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#19c2d8] to-[#00c48c] px-3.5 py-2 text-xs font-extrabold text-white shadow-lg shadow-[#00c48c]/20 transition hover:scale-[1.03] active:scale-95 whitespace-nowrap"
            aria-label={`Sakinisha ${BRAND_NAME}`}
          >
            <MelozenLogo size="sm" />
            <span>Install App</span>
            <Download className="size-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenCustomerCare}
            className="flex min-h-[44px] flex-col items-center gap-1 transition hover:scale-105 active:scale-95 shrink-0"
          >
            <div className="grid size-12 place-items-center rounded-full bg-[#1cd8d2] text-[#071921] shadow-xl shadow-[#1cd8d2]/30">
              <MessageCircle className="size-6" aria-hidden="true" />
            </div>
            <span className="text-xs font-bold text-foreground whitespace-nowrap">
              Huduma kwa Wateja
            </span>
          </button>
        </div>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#22c55e]/30 bg-[#22c55e]/10 px-3.5 py-2">
          <span className="pulse-dot inline-block size-2.5 rounded-full bg-[#22c55e]" />
          <span className="text-sm font-semibold text-foreground tabular-nums">
            {statusBadgeText ?? `Wazungu ${onlineCount} wapo mtandaoni`}
          </span>
        </div>
      </div>
    </header>
  );
}
