import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { WithdrawalTransaction } from '../../types';
import { BRAND_NAME, formatTZS } from '../../data/melozenData';

interface WithdrawHistoryModalProps {
  open: boolean;
  transactions: WithdrawalTransaction[];
  onClose: () => void;
}

type View = 'list' | 'receipt';

export function WithdrawHistoryModal({
  open,
  transactions,
  onClose,
}: WithdrawHistoryModalProps) {
  const [view, setView] = useState<View>('list');
  const [selectedTx, setSelectedTx] = useState<WithdrawalTransaction | null>(
    null
  );

  if (!open) return null;

  const handleClose = () => {
    setView('list');
    setSelectedTx(null);
    onClose();
  };

  const title =
    view === 'list' ? 'Withdraw History' : 'Risiti ya Muamala';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="history-modal-title"
    >
      <div className="modal-enter w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-[#152132] shadow-2xl">
        <div className="flex items-center justify-between bg-[#f4b740] px-5 py-3.5 text-[#1e1605]">
          <h3 id="history-modal-title" className="text-base font-extrabold">
            {title}
          </h3>
          <button
            type="button"
            onClick={handleClose}
            className="grid size-8 place-items-center rounded-full transition hover:bg-black/10"
            aria-label="Funga"
          >
            <X className="size-5" />
          </button>
        </div>

        {view === 'list' && (
          <div className="max-h-[70vh] overflow-y-auto p-5">
            {transactions.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm font-semibold text-slate-300">
                  Bado hujafanya ombi la kutoa pesa.
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Bonyeza “Toa Pesa” kutoa salio lako kwenda kwenye namba yako ya simu.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {transactions.map((tx) => {
                  const isCompleted = tx.status === 'Completed';
                  return (
                    <button
                      key={tx.id}
                      type="button"
                      onClick={() => {
                        setSelectedTx(tx);
                        setView('receipt');
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0e1829] p-4 text-left transition hover:border-[#00c48c]/50"
                    >
                      <div className="min-w-0">
                        <p className="text-base font-extrabold text-white tabular-nums">
                          {formatTZS(tx.total)}
                        </p>
                        {tx.recipientName && (
                          <p className="mt-0.5 text-xs font-extrabold text-[#00c48c]">
                            {tx.recipientName}
                          </p>
                        )}
                        {tx.phone && (
                          <p className="mt-0.5 text-xs font-semibold text-slate-300">
                            {tx.phone}
                            {tx.network ? ` • ${tx.network}` : ''}
                          </p>
                        )}
                        <p className="mt-0.5 text-xs text-slate-400 tabular-nums">
                          {tx.date}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-slate-400">
                          #{tx.id}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold ${
                          isCompleted
                            ? 'border-[#00c48c]/40 bg-[#00c48c]/15 text-[#00c48c]'
                            : 'border-[#f4b740]/30 bg-[#f4b740]/10 text-[#f4b740]'
                        }`}
                      >
                        {tx.status}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {view === 'receipt' && selectedTx && (
          <div className="p-5">
            <div className="rounded-2xl bg-white p-5 text-slate-900 shadow-lg">
              <div className="border-b border-dashed border-slate-300 pb-3 text-center">
                <p className="text-lg font-extrabold tracking-widest text-slate-900 uppercase">
                  {BRAND_NAME}
                </p>
                <p className="mt-0.5 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                  NOXERA TECHNOLOGY
                </p>
              </div>

              <div className="space-y-2 border-b border-dashed border-slate-300 py-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Date:</span>
                  <span className="font-semibold text-slate-800 tabular-nums">
                    {selectedTx.date}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Receipt #:</span>
                  <span className="font-mono font-semibold text-slate-800">
                    {selectedTx.id}
                  </span>
                </div>
                {selectedTx.recipientName && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500">Mpokeaji:</span>
                    <span className="font-extrabold text-slate-900">
                      {selectedTx.recipientName}
                    </span>
                  </div>
                )}
                {selectedTx.phone && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500">Sent To:</span>
                    <span className="font-semibold text-slate-800">
                      {selectedTx.phone}
                      {selectedTx.network ? ` (${selectedTx.network})` : ''}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-2 border-b border-slate-900 py-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-700">Amount:</span>
                  <span className="font-bold text-slate-900 tabular-nums">
                    {selectedTx.amount.toLocaleString('en-US')} TZS
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-700">Charges Fee:</span>
                  <span className="font-bold text-slate-900 tabular-nums">
                    {selectedTx.fee.toLocaleString('en-US')} TZS
                  </span>
                </div>
              </div>

              <div className="pt-3">
                <div className="flex items-center justify-between text-base">
                  <span className="font-extrabold text-slate-900">TOTAL:</span>
                  <span className="font-extrabold text-[#00a876] tabular-nums">
                    {selectedTx.total.toLocaleString('en-US')} TZS
                  </span>
                </div>
                <p className="mt-2 text-center text-[11px] font-semibold text-[#00a876] tabular-nums">
                  {formatTZS(selectedTx.total)} imetumwa kikamilifu
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold text-[#00c48c]">
              <CheckCircle2 className="size-4 shrink-0" />
              <span>Muamala umekamilika na kuthibitishwa.</span>
            </div>

            <button
              type="button"
              onClick={() => setView('list')}
              className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-2xl bg-[#00c48c] px-4 py-3 text-sm font-extrabold text-[#042219] shadow-md transition hover:brightness-105"
            >
              Rudi kwenye Historia
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

