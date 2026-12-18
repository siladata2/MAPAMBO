import { ArrowDownToLine, History, TrendingUp, UserPlus, Wallet } from 'lucide-react';
import { formatTZS, REGISTRATION_URL } from '../data/melozenData';

interface StatsDashboardProps {
  netProfit: number;
  balance: number;
  profitSubtitle?: string;
  onOpenWithdraw: () => void;
  onOpenHistory: () => void;
}

export function StatsDashboard({
  netProfit,
  balance,
  profitSubtitle = 'Mapato yote ya chati',
  onOpenWithdraw,
  onOpenHistory,
}: StatsDashboardProps) {
  return (
    <section className="mx-auto mt-4 max-w-5xl px-4">
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <div className="stat-card-profit flex flex-col justify-between p-4 sm:p-5">
          <div>
            <div className="flex items-center gap-2 opacity-95">
              <div className="grid size-9 shrink-0 place-items-center rounded-full bg-white/20">
                <TrendingUp className="size-5" aria-hidden="true" />
              </div>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider">
                Net Profit
              </span>
            </div>
            <p className="mt-3 text-xl sm:text-2xl font-extrabold tabular-nums">
              {formatTZS(netProfit)}
            </p>
          </div>
          <p className="mt-3 text-[11px] font-medium text-white/80">
            {profitSubtitle}
          </p>
        </div>

        <div className="stat-card-salio flex flex-col justify-between p-4 sm:p-5">
          <div>
            <div className="flex items-center gap-2 opacity-95">
              <div className="grid size-9 shrink-0 place-items-center rounded-full bg-white/20">
                <Wallet className="size-5" aria-hidden="true" />
              </div>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider">
                Balance
              </span>
            </div>
            <p className="mt-3 text-xl sm:text-2xl font-extrabold tabular-nums">
              {formatTZS(balance)}
            </p>
          </div>

          <div className="mt-3 flex flex-col gap-2">
            <button
              type="button"
              onClick={onOpenWithdraw}
              className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#f4b740] px-3 py-2 text-xs font-extrabold text-[#1e1605] shadow-md transition hover:brightness-105 active:scale-95 whitespace-nowrap"
            >
              <ArrowDownToLine className="size-4 shrink-0" aria-hidden="true" />
              <span>Toa Pesa</span>
            </button>
            <button
              type="button"
              onClick={onOpenHistory}
              className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/20 active:scale-95 whitespace-nowrap"
            >
              <History className="size-4 shrink-0" aria-hidden="true" />
              <span>Withdraw History</span>
            </button>
          </div>
        </div>
      </div>

      <a
        href={REGISTRATION_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#19c2d8] via-[#00c48c] to-[#19c2d8] px-4 py-4 text-base sm:text-lg font-extrabold text-white shadow-lg shadow-[#19c2d8]/25 transition hover:scale-[1.01] active:scale-[0.99]"
      >
        <UserPlus className="size-6 shrink-0" aria-hidden="true" />
        <span>Fungua Account Hapa</span>
      </a>
    </section>
  );
}
