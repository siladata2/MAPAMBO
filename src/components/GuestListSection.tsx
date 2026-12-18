import { useState } from 'react';
import { Clock, MessageCircle, Phone } from 'lucide-react';
import { Guest } from '../types';
import { formatTZS } from '../data/melozenData';
import { GuestAvatar } from './GuestAvatar';

interface GuestListSectionProps {
  guests: Guest[];
  onStartChat: (guest: Guest) => void;
  onStartCall: (guest: Guest) => void;
}

export function GuestListSection({
  guests,
  onStartChat,
  onStartCall,
}: GuestListSectionProps) {
  const [filter, setFilter] = useState<'all' | 'online'>('all');

  const visibleGuests =
    filter === 'online' ? guests.filter((g) => g.isOnline) : guests;

  return (
    <section className="mx-auto mt-8 max-w-5xl px-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-foreground">
            Wazungu wanaotafuta mwalimu
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Chagua mgeni, kisha chagua muda na malipo yako.
          </p>
        </div>

        <div className="inline-flex self-start rounded-xl bg-[#111b2b] p-1 border border-white/10">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-bold transition whitespace-nowrap ${
              filter === 'all'
                ? 'bg-[#1cd8d2] text-[#071921] shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Wote ({guests.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('online')}
            className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-bold transition whitespace-nowrap ${
              filter === 'online'
                ? 'bg-[#00c48c] text-[#042219] shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Online ({guests.filter((g) => g.isOnline).length})
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {visibleGuests.map((guest) => (
          <article
            key={guest.id}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#152132] p-3.5 shadow-sm transition hover:border-[#1cd8d2]/45 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="relative shrink-0">
                <GuestAvatar guest={guest} className="size-16" rounded="full" />
                {guest.isOnline && (
                  <span
                    className="pulse-dot absolute bottom-0.5 right-0.5 size-3.5 rounded-full border-2 border-[#152132] bg-[#22c55e]"
                    title="Online"
                  />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-base font-bold text-foreground">
                  {guest.name}, {guest.age}{' '}
                  <span className="ml-1" aria-hidden="true">
                    {guest.flag}
                  </span>
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {guest.country}
                </p>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                  <span className="font-extrabold text-[#00c48c] tabular-nums">
                    {formatTZS(guest.amount)}
                  </span>
                  <span className="text-slate-500" aria-hidden="true">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#1cd8d2]">
                    <Clock className="size-3 shrink-0" aria-hidden="true" />
                    {guest.durationLabel}
                  </span>
                </div>

                <p
                  className={`mt-1 text-[11px] font-bold ${
                    guest.isOnline ? 'text-[#22c55e]' : 'text-[#f87171]'
                  }`}
                >
                  {guest.statusText}
                </p>
              </div>
            </div>

            <div className="mt-3.5 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onStartChat(guest)}
                className="btn-chat col-span-2 flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-extrabold shadow-md transition active:scale-95 whitespace-nowrap"
              >
                <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
                <span>Start Chat</span>
              </button>
              <button
                type="button"
                onClick={() => onStartCall(guest)}
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#1cd8d2]/40 bg-[#1cd8d2]/10 px-2 py-2.5 text-xs font-extrabold text-[#1cd8d2] transition hover:bg-[#1cd8d2]/20 active:scale-95 whitespace-nowrap"
              >
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                <span>Voice Call</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
