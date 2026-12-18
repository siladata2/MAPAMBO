import { useEffect, useState } from 'react';
import { PhoneOff, X } from 'lucide-react';
import { Guest } from '../../types';
import { GuestAvatar } from '../GuestAvatar';

interface VoiceCallModalProps {
  guest: Guest | null;
  onClose: () => void;
}

export function VoiceCallModal({ guest, onClose }: VoiceCallModalProps) {
  const [connected, setConnected] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!guest || !guest.isOnline) return;
    setConnected(false);
    setSeconds(0);

    const ringTimer = setTimeout(() => {
      setConnected(true);
    }, 2200);

    return () => clearTimeout(ringTimer);
  }, [guest]);

  useEffect(() => {
    if (!connected) return;
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [connected]);

  if (!guest) return null;

  const formatDuration = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')} : ${String(rem).padStart(2, '0')}`;
  };

  if (!guest.isOnline) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-enter w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-[#152132] shadow-2xl">
          <div className="flex items-center justify-between bg-[#1cd8d2] px-5 py-3.5 text-[#071921]">
            <h3 className="text-base font-extrabold">{guest.name}</h3>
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
            <div className="mx-auto w-fit">
              <GuestAvatar guest={guest} className="size-40" rounded="square" />
            </div>
            <h4 className="mt-4 text-lg font-extrabold text-white">
              {guest.name}, {guest.age} {guest.flag}
            </h4>
            <p className="mt-0.5 text-sm text-slate-400">{guest.country}</p>
            <p className="mt-4 text-sm font-semibold text-[#ef4444]">
              {guest.name} hayupo online kwa sasa. Tafadhali chagua mwingine aliye online.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-[#1cd8d2] px-4 py-3 text-sm font-extrabold text-[#071921]"
            >
              Chagua Mwingine
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-call-title"
    >
      <div className="modal-enter w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-[#152132] shadow-2xl">
        <div className="flex items-center justify-between bg-[#1cd8d2] px-5 py-3.5 text-[#071921]">
          <h3 id="voice-call-title" className="text-base font-extrabold">
            Simu ya Sauti — {guest.name}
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
          <div className="mx-auto w-fit rounded-full p-1 ring-2 ring-[#1cd8d2]/50">
            <GuestAvatar guest={guest} className="size-28" rounded="full" />
          </div>

          <h4 className="mt-5 text-lg font-extrabold text-white">
            {guest.name}, {guest.age} {guest.flag}
          </h4>

          <p className="mt-1.5 text-sm text-slate-300">
            {connected ? 'Simu ya sauti inaendelea' : 'Inaita... simu ya sauti'}
          </p>

          {connected && (
            <div className="mx-auto mt-3 inline-flex rounded-xl border border-[#1cd8d2]/30 bg-[#1cd8d2]/10 px-4 py-1.5 font-mono text-sm font-bold text-[#1cd8d2] tabular-nums">
              {formatDuration(seconds)}
            </div>
          )}

          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            Simu ni bure — hakuna malipo. Malipo ni kwa chati pekee.
          </p>
        </div>

        <div className="border-t border-white/10 bg-[#111b2b] py-5 flex justify-center">
          <button
            type="button"
            onClick={onClose}
            className="grid size-14 place-items-center rounded-full bg-[#dc2626] text-white shadow-lg shadow-[#dc2626]/30 transition hover:bg-[#b91c1c] active:scale-95"
            aria-label="Kata simu"
          >
            <PhoneOff className="size-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
