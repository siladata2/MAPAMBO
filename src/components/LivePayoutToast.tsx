import { Bell, BellOff, X } from 'lucide-react';
import { PayoutToast } from '../types';
import { formatTZS } from '../data/melozenData';

interface LivePayoutToastProps {
  toast: PayoutToast | null;
  isMuted: boolean;
  onToggleMute: () => void;
  onDismiss: () => void;
}

export function LivePayoutToast({
  toast,
  isMuted,
  onToggleMute,
  onDismiss,
}: LivePayoutToastProps) {
  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3">
      <div
        role="status"
        className="toast-enter pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-2xl border border-white/20 bg-gradient-to-r from-[#2dd4bf]/95 via-[#38bdf8]/95 to-[#818cf8]/95 px-3.5 py-2.5 text-left text-slate-950 shadow-2xl backdrop-blur-md"
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleMute();
          }}
          aria-pressed={isMuted}
          aria-label={
            isMuted ? 'Washa sauti ya arifa' : 'Nyamazisha sauti za arifa zote'
          }
          title={
            isMuted
              ? 'Arifa zimenyamazishwa — Bonyeza kuwasha'
              : 'Bonyeza kunyamazisha arifa zote'
          }
          className={`grid size-10 shrink-0 place-items-center rounded-full transition active:scale-95 ${
            isMuted
              ? 'bg-slate-900/75 text-rose-300 ring-2 ring-white/40'
              : 'bg-white/30 text-slate-900 hover:bg-white/45'
          }`}
        >
          {isMuted ? (
            <BellOff className="size-5" aria-hidden="true" />
          ) : (
            <Bell className="size-5" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={onDismiss}
          className="min-w-0 flex-1 text-left"
          aria-label="Funga taarifa ya malipo"
        >
          <p className="text-xs font-semibold leading-snug text-white">
            <span className="font-extrabold">{toast.name}</span> kutoka{' '}
            <span className="font-semibold">{toast.city}</span> ametoa{' '}
            <span className="font-extrabold text-[#fef08a] tabular-nums">
              {formatTZS(toast.amount)}
            </span>
          </p>
          <p className="mt-0.5 flex items-center gap-2 text-[11px] font-medium text-white/90">
            <span>{toast.timeAgo}</span>
            {isMuted && (
              <span className="rounded-full bg-slate-950/45 px-2 py-0.5 text-[10px] font-bold text-rose-200">
                Kimya (Muted)
              </span>
            )}
          </p>
        </button>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Funga"
          className="grid size-7 shrink-0 place-items-center rounded-full text-white/85 transition hover:bg-black/15 hover:text-white"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
