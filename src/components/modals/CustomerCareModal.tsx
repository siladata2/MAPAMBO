import { MessageSquareText, Phone, Radio, X } from 'lucide-react';
import {
  SUPPORT_PHONE,
  WHATSAPP_CHANNEL_URL,
} from '../../data/melozenData';

interface CustomerCareModalProps {
  open: boolean;
  onClose: () => void;
}

export function CustomerCareModal({ open, onClose }: CustomerCareModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customer-care-modal-title"
    >
      <div className="modal-enter w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-[#152132] shadow-2xl">
        <div className="flex items-center justify-between bg-[#1cd8d2] px-5 py-3.5 text-[#071921]">
          <h3 id="customer-care-modal-title" className="text-base font-extrabold">
            Customer Care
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

        <div className="p-5">
          <p className="text-sm leading-relaxed text-slate-300">
            Wasiliana nasi moja kwa moja kwa kupiga simu au kutuma SMS ya kawaida — tupo tayari kukusaidia.
          </p>

          <div className="mt-5 space-y-3">
            <a
              href={`tel:${SUPPORT_PHONE}`}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#00c48c] px-4 py-3 text-sm font-extrabold text-[#042219] shadow-md transition hover:brightness-105"
            >
              <Phone className="size-5 shrink-0" />
              <span>Piga Simu — {SUPPORT_PHONE}</span>
            </a>

            <a
              href={`sms:${SUPPORT_PHONE}`}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#1cd8d2]/40 bg-[#1cd8d2]/10 px-4 py-3 text-sm font-bold text-[#1cd8d2] transition hover:bg-[#1cd8d2]/20"
            >
              <MessageSquareText className="size-5 shrink-0" />
              <span>Tuma SMS — {SUPPORT_PHONE}</span>
            </a>

            <a
              href={WHATSAPP_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#00c48c]/40 bg-[#00c48c]/10 px-4 py-3 text-sm font-bold text-[#00c48c] transition hover:bg-[#00c48c]/20"
            >
              <Radio className="size-5 shrink-0" />
              <span>Jiunge na Channel Yetu</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="mt-5 flex min-h-[44px] w-full items-center justify-center rounded-xl text-sm font-semibold text-slate-400 transition hover:text-white"
          >
            Funga
          </button>
        </div>
      </div>
    </div>
  );
}
