import { CheckCircle2, Download, Share2, Smartphone, X } from 'lucide-react';
import { BRAND_NAME } from '../../data/melozenData';
import { MelozenLogo } from '../MelozenLogo';

interface InstallAppModalProps {
  open: boolean;
  canPromptInstall: boolean;
  isInstalled: boolean;
  onTriggerNativeInstall: () => void;
  onClose: () => void;
}

export function InstallAppModal({
  open,
  canPromptInstall,
  isInstalled,
  onTriggerNativeInstall,
  onClose,
}: InstallAppModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
    >
      <div className="modal-enter w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-[#152132] shadow-2xl">
        <div className="flex items-center justify-between bg-[#1cd8d2] px-5 py-3.5 text-[#071921]">
          <h3 id="install-modal-title" className="text-base font-extrabold">
            Sakinisha {BRAND_NAME}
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

        <div className="p-6">
          <div className="flex items-center gap-3">
            <MelozenLogo size="lg" />
            <div>
              <p className="text-base font-extrabold text-white">{BRAND_NAME}</p>
              <p className="text-xs text-slate-400">
                Weka app kwenye skrini ya simu yako kwa matumizi ya haraka
              </p>
            </div>
          </div>

          {isInstalled ? (
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-[#00c48c]/40 bg-[#00c48c]/15 p-4 text-sm font-bold text-[#6ef7c8]">
              <CheckCircle2 className="size-6 shrink-0" />
              <span>App ya {BRAND_NAME} tayari imesakinishwa kwenye kifaa chako!</span>
            </div>
          ) : (
            <>
              {canPromptInstall && (
                <button
                  type="button"
                  onClick={onTriggerNativeInstall}
                  className="mt-5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#19c2d8] to-[#00c48c] px-4 py-3 text-sm font-extrabold text-[#042219] shadow-lg transition hover:brightness-105 active:scale-95"
                >
                  <Download className="size-5 shrink-0" />
                  <span>Sakinisha (Install) Sasa</span>
                </button>
              )}

              <div className="mt-5 space-y-3 text-sm text-slate-300">
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0e1829] p-3.5">
                  <Smartphone className="mt-0.5 size-5 shrink-0 text-[#00c48c]" />
                  <div>
                    <p className="font-bold text-white">Kwenye Android (Chrome):</p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      Bonyeza nukta tatu (⋮) juu kulia kisha chagua{' '}
                      <span className="font-semibold text-white">
                        “Install app”
                      </span>{' '}
                      au{' '}
                      <span className="font-semibold text-white">
                        “Add to Home screen”
                      </span>
                      .
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0e1829] p-3.5">
                  <Share2 className="mt-0.5 size-5 shrink-0 text-[#1cd8d2]" />
                  <div>
                    <p className="font-bold text-white">Kwenye iPhone (Safari):</p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      Bonyeza alama ya Share chini kisha chagua{' '}
                      <span className="font-semibold text-white">
                        “Add to Home Screen”
                      </span>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}

          <button
            type="button"
            onClick={onClose}
            className="mt-5 flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-[#1cd8d2] px-4 py-3 text-sm font-extrabold text-[#071921] shadow-md transition hover:brightness-105"
          >
            {isInstalled ? 'Sawa' : 'Nimeelewa'}
          </button>
        </div>
      </div>
    </div>
  );
}
