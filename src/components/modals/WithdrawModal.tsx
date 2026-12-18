import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownToLine,
  CheckCircle2,
  FileText,
  X,
} from 'lucide-react';
import { formatTZS } from '../../data/melozenData';
import { unlockSmsAudio } from '../../utils/smsSound';

interface WithdrawModalProps {
  open: boolean;
  balance: number;
  onClose: () => void;
  onSubmitWithdraw: (
    amount: number,
    fee: number,
    network: string,
    phone: string,
    recipientName: string,
    refId: string
  ) => void;
}

type Step = 'input' | 'confirm' | 'loading' | 'success';

const NETWORKS = [
  'M-Pesa (Vodacom)',
  'Tigo Pesa / Mixx by Yas',
  'Airtel Money',
  'HaloPesa',
];

const RECIPIENT_BY_NETWORK: Record<string, string> = {
  'M-Pesa (Vodacom)': 'JUMANNE HASSAN',
  'Tigo Pesa / Mixx by Yas': 'NEEMA KISANGA',
  'Airtel Money': 'KELVIN TARIMO',
  HaloPesa: 'AMINA SHAYO',
};

function calculateFee(amount: number): { ada: number; tozo: number; totalFee: number } {
  if (amount <= 0) return { ada: 0, tozo: 0, totalFee: 0 };
  const ada =
    amount <= 20000
      ? 300
      : amount <= 50000
        ? 500
        : amount <= 150000
          ? 1000
          : 1500;
  const tozo = 0;
  return { ada, tozo, totalFee: ada + tozo };
}

function generateWithdrawRefId(dateObj: Date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const yy = String(dateObj.getFullYear()).slice(-2);
  const mm = pad(dateObj.getMonth() + 1);
  const dd = pad(dateObj.getDate());
  const hh = pad(dateObj.getHours());
  const min = pad(dateObj.getMinutes());
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `PP${yy}${mm}${dd}.${hh}${min}.S${rand}`;
}

export function WithdrawModal({
  open,
  balance,
  onClose,
  onSubmitWithdraw,
}: WithdrawModalProps) {
  const [step, setStep] = useState<Step>('input');
  const [network, setNetwork] = useState(NETWORKS[0]);
  const [phone, setPhone] = useState('');
  const [rawAmount, setRawAmount] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [progressPct, setProgressPct] = useState(0);
  const [progressText, setProgressText] = useState('');
  const [completedReceipt, setCompletedReceipt] = useState<{
    recipientName: string;
    sentTo: string;
    amount: number;
    fee: number;
    total: number;
    refId: string;
  } | null>(null);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (open) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setStep('input');
      setErrorMsg('');
      setRawAmount('');
      setProgressPct(0);
      setCompletedReceipt(null);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [open]);

  if (!open) return null;

  const numericAmount = Math.max(0, Math.floor(Number(rawAmount) || 0));
  const { ada, tozo, totalFee } = calculateFee(numericAmount);
  const totalDeduction = numericAmount + totalFee;
  const recipientName = RECIPIENT_BY_NETWORK[network] || 'JUMANNE HASSAN';

  const handleGoToReceiptPreview = () => {
    const cleanPhone = phone.trim();
    if (!cleanPhone || cleanPhone.replace(/\D/g, '').length < 9) {
      setErrorMsg('Tafadhali weka namba sahihi ya simu ya kupokea malipo.');
      return;
    }
    if (!numericAmount || numericAmount < 5000) {
      setErrorMsg('Kima cha chini cha kutoa pesa ni TZS 5,000.');
      return;
    }
    if (totalDeduction > balance) {
      setErrorMsg(
        `Salio halitoshi! Unahitaji angalau ${formatTZS(totalDeduction)} (pamoja na makato ya ${formatTZS(totalFee)}).`
      );
      return;
    }

    setErrorMsg('');
    setStep('confirm');
  };

  const handleConfirmWithdraw = () => {
    unlockSmsAudio();
    const cleanPhone = phone.trim();
    setStep('loading');
    setProgressPct(15);
    setProgressText(`Inatuma ${formatTZS(numericAmount)} kwenda ${recipientName}...`);

    const refId = generateWithdrawRefId(new Date());
    let tick = 0;
    const totalTicks = 10;

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      tick += 1;
      const pct = Math.min(100, Math.round((tick / totalTicks) * 100));
      setProgressPct(pct);

      if (tick === 4) {
        setProgressText('Inathibitisha muamala na kutengeneza Ref ID...');
      } else if (tick === 8) {
        setProgressText('Inakamilisha uhamisho wa pesa...');
      }

      if (tick >= totalTicks) {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        onSubmitWithdraw(
          numericAmount,
          totalFee,
          network,
          cleanPhone,
          recipientName,
          refId
        );
        setCompletedReceipt({
          recipientName,
          sentTo: `${cleanPhone} (${network})`,
          amount: numericAmount,
          fee: totalFee,
          total: totalDeduction,
          refId,
        });
        setStep('success');
      }
    }, 220);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="withdraw-modal-title"
    >
      <div className="modal-enter max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/15 bg-[#152132] shadow-2xl">
        <div className="flex items-center justify-between bg-[#f4b740] px-5 py-3.5 text-[#1e1605]">
          <h3 id="withdraw-modal-title" className="text-base font-extrabold">
            {step === 'confirm' ? 'Risiti ya Uhakiki' : 'Toa Pesa Kwenye Simu'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-full transition hover:bg-black/10"
            aria-label="Funga"
          >
            <X className="size-5" />
          </button>
        </div>

        {step === 'input' && (
          <div className="p-5 sm:p-6">
            <div className="rounded-2xl border border-[#00c48c]/40 bg-[#0d1f2d] p-4 text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Salio Linalopatikana
              </p>
              <p className="mt-1 text-3xl font-extrabold text-[#00c48c] tabular-nums">
                {formatTZS(balance)}
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                Kima cha chini cha kutoa: <strong className="text-slate-200">TZS 5,000</strong>
              </p>
            </div>

            <div className="mt-4 space-y-3.5 text-left">
              <div>
                <label
                  htmlFor="withdraw-network"
                  className="mb-1.5 block text-xs font-bold uppercase text-slate-300"
                >
                  Chagua Mtandao wa Malipo
                </label>
                <select
                  id="withdraw-network"
                  value={network}
                  onChange={(e) => setNetwork(e.target.value)}
                  className="w-full rounded-2xl border border-white/15 bg-[#0b1322] px-4 py-3 text-sm font-bold text-white focus:border-[#00c48c] focus:outline-none"
                >
                  {NETWORKS.map((net) => (
                    <option key={net} value={net}>
                      {net}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="withdraw-phone"
                  className="mb-1.5 block text-xs font-bold uppercase text-slate-300"
                >
                  Namba ya Simu ya Kupokea Pesa
                </label>
                <input
                  id="withdraw-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Mfano: 0754XXXXXX"
                  className="w-full rounded-2xl border border-white/15 bg-[#0b1322] px-4 py-3 text-sm font-bold text-white placeholder:text-slate-500 focus:border-[#00c48c] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="withdraw-amount"
                  className="mb-1.5 block text-xs font-bold uppercase text-slate-300"
                >
                  Kiasi Unachotoa (TZS)
                </label>
                <input
                  id="withdraw-amount"
                  type="number"
                  inputMode="numeric"
                  min={5000}
                  value={rawAmount}
                  onChange={(e) => {
                    setRawAmount(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Weka kiasi (mfano: 50000)"
                  className="w-full rounded-2xl border border-white/15 bg-[#0b1322] px-4 py-3 text-sm font-extrabold text-white placeholder:text-slate-500 focus:border-[#00c48c] focus:outline-none tabular-nums"
                />
              </div>

              <div className="grid grid-cols-3 gap-2 pt-0.5">
                {[5000, 25000, 50000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setRawAmount(String(amt));
                      if (errorMsg) setErrorMsg('');
                    }}
                    className="rounded-xl border border-white/15 bg-[#0e1829] px-2 py-2.5 text-xs font-extrabold text-slate-200 transition hover:border-[#00c48c] hover:text-[#00c48c] tabular-nums"
                  >
                    TZS {amt.toLocaleString('en-US')}
                  </button>
                ))}
              </div>
            </div>

            {errorMsg && (
              <div className="mt-4 rounded-xl border border-[#ef4444]/40 bg-[#ef4444]/10 px-3.5 py-2.5 text-xs font-bold text-[#fca5a5]">
                {errorMsg}
              </div>
            )}

            <button
              type="button"
              onClick={handleGoToReceiptPreview}
              className="mt-5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-[#00c48c] px-4 py-3 text-sm font-extrabold text-[#042219] shadow-md transition hover:brightness-105 active:scale-95"
            >
              <ArrowDownToLine className="size-4 shrink-0" />
              <span>TOA PESA</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="mt-2.5 flex min-h-[42px] w-full items-center justify-center text-sm font-semibold text-slate-400 transition hover:text-white"
            >
              Baadaye
            </button>
          </div>
        )}

        {step === 'confirm' && (
          <div className="p-5 sm:p-6">
            <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#f4b740]/15 text-[#f4b740]">
              <FileText className="size-6" />
            </div>

            <h4 className="mt-3 text-center text-lg font-extrabold text-white">
              Hakiki Taarifa za Muamala
            </h4>
            <p className="mt-1 text-center text-xs text-slate-300">
              Kagua jina la mpokeaji na makato kisha bonyeza Thibitisha.
            </p>

            <div className="mt-4 rounded-2xl bg-white p-4 text-slate-900 shadow-lg">
              <div className="border-b border-dashed border-slate-300 pb-2.5 text-center">
                <p className="text-xs font-extrabold tracking-widest text-slate-700 uppercase">
                  RISITI YA MUAMALA • NOXERATECH
                </p>
              </div>

              <div className="space-y-2.5 border-b border-dashed border-slate-300 py-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Mtandao:</span>
                  <span className="font-extrabold text-slate-900">{network}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Namba ya Simu:</span>
                  <span className="font-extrabold text-slate-900">{phone.trim()}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Jina la Mpokeaji:</span>
                  <span className="font-black text-[#087b2b] uppercase">
                    {recipientName}
                  </span>
                </div>
              </div>

              <div className="space-y-2 border-b border-slate-900 py-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-600 font-semibold">Kiasi cha Kutoa:</span>
                  <span className="font-extrabold text-slate-900 tabular-nums">
                    {formatTZS(numericAmount)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-600 font-semibold">
                    Makato (Ada {formatTZS(ada)} + Tozo {formatTZS(tozo)}):
                  </span>
                  <span className="font-extrabold text-rose-600 tabular-nums">
                    {formatTZS(totalFee)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 text-sm">
                <span className="font-extrabold text-slate-900">JUMLA:</span>
                <span className="text-base font-black text-[#00a876] tabular-nums">
                  {formatTZS(totalDeduction)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirmWithdraw}
              className="mt-5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-[#00c48c] px-4 py-3 text-sm font-extrabold text-[#042219] shadow-md transition hover:brightness-105 active:scale-95"
            >
              <CheckCircle2 className="size-4 shrink-0" />
              <span>THIBITISHA KUTOA PESA</span>
            </button>

            <button
              type="button"
              onClick={() => setStep('input')}
              className="mt-2.5 flex min-h-[42px] w-full items-center justify-center text-sm font-semibold text-slate-400 transition hover:text-white"
            >
              Rudi / Badilisha Taarifa
            </button>
          </div>
        )}

        {step === 'loading' && (
          <div className="px-6 py-12 text-center">
            <div className="mx-auto size-12 animate-spin rounded-full border-4 border-white/15 border-t-[#00c48c]" />
            <p className="mt-5 text-sm font-extrabold text-white">
              {progressText}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Mtandao: {network} • Tafadhali subiri sekunde chache
            </p>
            <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#1cd8d2] to-[#00c48c] transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {step === 'success' && completedReceipt && (
          <div className="p-6 text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-full bg-[#00c48c]/20 text-[#00c48c]">
              <CheckCircle2 className="size-8" />
            </div>

            <h4 className="mt-3 text-xl font-extrabold text-white">
              Transfer Initiated
            </h4>
            <p className="mt-1 text-xs font-medium text-slate-300">
              Your funds have been sent and will arrive shortly.
            </p>

            <div className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-[#0e1829] p-4 text-left text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-400">
                  Jina la Mpokeaji
                </span>
                <span className="text-right text-xs font-black text-[#00c48c]">
                  {completedReceipt.recipientName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-400">
                  Sent To
                </span>
                <span className="text-right text-xs font-extrabold text-white">
                  {completedReceipt.sentTo}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-400">
                  Amount
                </span>
                <span className="text-base font-extrabold text-[#00c48c] tabular-nums">
                  {completedReceipt.amount.toLocaleString('en-US')} TZS
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-400">
                  Makato
                </span>
                <span className="text-xs font-bold text-slate-200 tabular-nums">
                  {completedReceipt.fee.toLocaleString('en-US')} TZS
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-400">
                  Ref ID
                </span>
                <span className="font-mono text-xs font-extrabold text-slate-200">
                  {completedReceipt.refId}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-5 flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-[#00c48c] px-4 py-3 text-sm font-extrabold text-[#042219] shadow-md transition hover:brightness-105"
            >
              DONE
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
