import { MessageSquareText, Phone, Radio, Star } from 'lucide-react';
import {
  BRAND_NAME,
  SUPPORT_PHONE,
  TESTIMONIALS,
  WHATSAPP_CHANNEL_URL,
} from '../data/melozenData';

export function SupportAndReviews() {
  return (
    <>
      <section className="mx-auto mt-10 max-w-5xl px-4">
        <div className="rounded-2xl border border-white/10 bg-[#152132] p-5">
          <h2 className="text-lg font-bold text-foreground">
            Huduma kwa Wateja
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Una tatizo au swali? Piga simu au tuma SMS ya kawaida moja kwa moja.
          </p>

          <div className="mt-4 space-y-2.5">
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={`tel:${SUPPORT_PHONE}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#00c48c] px-4 py-3 text-sm font-bold text-[#042219] shadow transition hover:brightness-105"
              >
                <Phone className="size-5 shrink-0" aria-hidden="true" />
                <span>Piga Simu — {SUPPORT_PHONE}</span>
              </a>

              <a
                href={`sms:${SUPPORT_PHONE}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#1cd8d2]/40 bg-[#1cd8d2]/10 px-4 py-3 text-sm font-semibold text-[#1cd8d2] transition hover:bg-[#1cd8d2]/20"
              >
                <MessageSquareText className="size-5 shrink-0" aria-hidden="true" />
                <span>Tuma SMS — {SUPPORT_PHONE}</span>
              </a>
            </div>

            <a
              href={WHATSAPP_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#00c48c]/40 bg-[#00c48c]/10 px-4 py-3 text-sm font-semibold text-[#00c48c] transition hover:bg-[#00c48c]/20"
            >
              <Radio className="size-5 shrink-0" aria-hidden="true" />
              <span>Jiunge na Channel Yetu</span>
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-5xl px-4">
        <h2 className="text-lg font-bold text-foreground">
          Maoni ya Watumiaji
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Wanachosema wanaotumia {BRAND_NAME} kila siku.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-white/10 bg-[#152132] p-4 shadow-sm"
            >
              <div className="flex items-center gap-1 text-[#fbbf24]" aria-label="Nyota 5 kati ya 5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="size-4 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-foreground">
                “{item.quote}”
              </p>
              <p className="mt-2 text-xs font-semibold text-muted-foreground">
                {item.name} — {item.city}
              </p>
            </article>
          ))}
        </div>
      </section>

      <footer className="mx-auto mt-10 max-w-5xl px-4 pb-8 text-center text-xs text-slate-500">
        <p>
          © {new Date().getFullYear()} {BRAND_NAME}. Connect • Chat • Belong.
        </p>
      </footer>
    </>
  );
}
