import { ShieldCheck, X } from 'lucide-react';
import {
  ACTIVATION_FEE,
  formatTZS,
  REGISTRATION_URL,
} from '../../data/melozenData';

interface ActivateAccountModalProps {
  open: boolean;
  balance: number;
  onClose: () => void;
}

export function ActivateAccountModal({
  open,
  balance,
  onClose,
}: ActivateAccountModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="activate-account-title"
    >
      <div className="modal-enter w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-[#152132] shadow-2xl">
        <div className="flex items-center justify-between bg-[#f4b740] px-5 py-3.5 text-[#1e1605]">
          <h3 id="activate-account-title" className="text-base font-extrabold">
            Fungua Akaunti Kutoa Pesa
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-full hover:bg-black/10 transition"
            aria-label="Funga"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="p-6 text-center">
          <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-white/10 text-[#f4b740]">
            <ShieldCheck className="size-7" />
          </div>

          <p className="mt-3 text-2xl" aria-hidden="true">
            🎉
          </p>

          <p className="mt-2 text-xs font-medium text-slate-400">
            Salio lako kwa sasa
          </p>
          <p className="mt-1 text-3xl font-extrabold text-[#00c48c] tabular-nums">
            {formatTZS(balance)}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Hongera! Pesa zako zipo salama. Ili kupokea malipo yako yaingie moja kwa moja kwenye namba yako ya simu (M-Pesa, Tigo Pesa au Airtel Money), fungua na u-activate akaunti yako sasa kwa kulipia{' '}
            <span className="font-bold text-white tabular-nums">
              {formatTZS(ACTIVATION_FEE)}
            </span>
            .
          </p>

          <a
            href={REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-[#f4b740] px-4 py-3 text-sm font-extrabold text-[#1e1605] shadow-md transition hover:brightness-105 active:scale-95"
          >
            <ShieldCheck className="size-5 shrink-0" />
            <span className="tabular-nums">
              Fungua &amp; Activate Akaunti — {formatTZS(ACTIVATION_FEE)}
            </span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="mt-3 flex min-h-[44px] w-full items-center justify-center text-sm font-semibold text-slate-400 transition hover:text-white"
          >
            Baadaye
          </button>
        </div>
      </div>
    </div>
  );
}
