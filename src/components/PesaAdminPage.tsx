import {useCallback, useEffect, useState} from 'react';

interface PesaConfig {
  startBalance: number;
  chatPerMinute: number;
  videoReward: number;
  aiReward: number;
  balanceAdjust: number;
}

const ROWS: Array<{key: keyof Omit<PesaConfig, never>; label: string; desc: string}> = [
  {key: 'startBalance', label: 'Salio la Mwanzo (Sites zote)', desc: 'Balance ambayo mtumiaji mpya huanza nayo — Chati, Video na AI'},
  {key: 'chatPerMinute', label: 'Chati Kiswahili — Kwa Dakika', desc: 'Amount ya kila dakika ya chat na mgeni'},
  {key: 'videoReward', label: 'Kutazama Video — Kwa Video', desc: 'Amount ya video moja (0 = bei za videos zinazotofautiana)'},
  {key: 'aiReward', label: 'Fundisha AI — Kwa Zoezi', desc: 'Amount ya zoezi moja la AI (0 = kiasi cha zoezi yenyewe)'},
];

export function PesaAdminPage() {
  const [pin, setPin] = useState('');
  const [authed, setAuthed] = useState(false);
  const [config, setConfig] = useState<PesaConfig>({
    startBalance: 4211550,
    chatPerMinute: 3500,
    videoReward: 3000,
    aiReward: 0,
    balanceAdjust: 0,
  });
  const [adjustInput, setAdjustInput] = useState('');
  const [adjustDir, setAdjustDir] = useState<'add' | 'sub'>('add');
  const [draft, setDraft] = useState<PesaConfig>({...config});
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/pesa-config');
      if (res.ok) {
        const data = (await res.json()) as PesaConfig;
        setConfig(data);
        setDraft({...data});
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const save = async () => {
    setBusy(true);
    setMsg(null);
    setError(null);
    try {
      const res = await fetch('/api/pesa-config', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({...draft, pin: pin.trim()}),
      });
      const data = await res.json();
      if (res.ok && data?.ok) {
        const next: PesaConfig = {
          startBalance: Number(data.startBalance),
          chatPerMinute: Number(data.chatPerMinute),
          videoReward: Number(data.videoReward),
          aiReward: Number(data.aiReward),
          balanceAdjust: Number(data.balanceAdjust) || 0,
        };
        setConfig(next);
        setDraft({...next});
        setMsg('Amounts zimehifadhiwa — zinatumika kwa wageni wote papo hapo.');
      } else {
        setError(data?.message || data?.error || 'Kuhifadhi kumeshindikana.');
      }
    } catch {
      setError('Hitilafu ya mtandao.');
    } finally {
      setBusy(false);
    }
  };

  const applyAdjust = async (direction: 'add' | 'sub') => {
    const amt = Math.round(Number(adjustInput));
    if (!Number.isFinite(amt) || amt <= 0) {
      setError('Weka amount sahihi kwanzi.');
      return;
    }
    const nextAdjust = direction === 'add'
      ? config.balanceAdjust + amt
      : Math.max(-1_000_000_000, config.balanceAdjust - amt);
    setBusy(true); setMsg(null); setError(null);
    try {
      const res = await fetch('/api/pesa-config', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({...config, balanceAdjust: nextAdjust, pin: pin.trim()}),
      });
      const data = await res.json();
      if (res.ok && data?.ok) {
        const next: PesaConfig = {
          startBalance: Number(data.startBalance),
          chatPerMinute: Number(data.chatPerMinute),
          videoReward: Number(data.videoReward),
          aiReward: Number(data.aiReward),
          balanceAdjust: Number(data.balanceAdjust) || 0,
        };
        setConfig(next); setDraft({...next});
        setAdjustInput('');
        setMsg((direction === 'add' ? 'Hela imeongezwa: +' : 'Hela imepunguzwa: -') + fmt(amt) + ' TSh kwa sites zote — imehifadhiwa.');
      } else {
        setError(data?.message || data?.error || 'Kuhifadhi kumeshindikana.');
      }
    } catch {
      setError('Hitilafu ya mtandao.');
    } finally {
      setBusy(false);
    }
  };

  const fmt = (n: number) => Number(n || 0).toLocaleString();

  return (
    <div className="min-h-screen w-full bg-[#0d1522] text-white flex flex-col items-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <div className="text-3xl">💰</div>
          <h1 className="text-xl font-extrabold mt-1">Pesa — MAPAMBO Admin</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Ongeza au punguza amount ya sites zote: Chati Kiswahili, Kutazama Video na Fundisha AI.
          </p>
        </div>

        {msg && <p className="text-xs font-bold text-emerald-400 text-center mb-3">{msg}</p>}
        {error && <p className="text-xs font-bold text-red-400 text-center mb-3">{error}</p>}

        <div className="space-y-4">
          <div className="rounded-2xl bg-[#1a2f1f] border border-emerald-500/30 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-sm">Salio la Watumiaji (Sites zote)</p>
                <p className="text-[11px] text-zinc-400">Ongeza au punguza hela kwa watumiaji wote papo hapo — inahifadhi pamoja na mengine.</p>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400 whitespace-nowrap">
                sasa: {fmt(config.startBalance + config.balanceAdjust)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAdjustDir('add')}
                className={`w-11 h-11 rounded-lg text-lg font-bold ${adjustDir === 'add' ? 'bg-emerald-500 text-[#04140d]' : 'bg-white/10 text-zinc-300'}`}
                title="Ongeza"
              >
                +
              </button>
              <input
                type="number"
                min={0}
                value={adjustInput}
                onChange={(e) => setAdjustInput(e.target.value)}
                placeholder="Amount (mf. 1000)"
                className="flex-1 rounded-lg bg-black/30 border border-white/15 px-3 py-2.5 text-sm font-mono tabular-nums text-center"
              />
              <button
                type="button"
                onClick={() => setAdjustDir('sub')}
                className={`w-11 h-11 rounded-lg text-lg font-bold ${adjustDir === 'sub' ? 'bg-red-500 text-white' : 'bg-white/10 text-zinc-300'}`}
                title="Punguza"
              >
                −
              </button>
            </div>
            <button
              type="button"
              disabled={busy || !authed || !(Number(adjustInput) > 0)}
              onClick={() => applyAdjust(adjustDir)}
              className={`w-full py-3 rounded-xl text-base font-extrabold tracking-wide ${adjustDir === 'add' ? 'bg-emerald-500 text-[#04140d] hover:bg-emerald-400' : 'bg-red-500 text-white hover:bg-red-400'} disabled:opacity-50`}
            >
              {busy ? 'INATUMA…' : `TUMA ${adjustDir === 'add' ? '(ONGEZA)' : '(PUNGUZA)'} ${adjustInput ? fmt(Number(adjustInput)) : ''}`}
            </button>
          </div>

          {ROWS.map((row) => (
            <div key={row.key} className="rounded-2xl bg-[#152238] border border-white/10 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm">{row.label}</p>
                  <p className="text-[11px] text-zinc-400">{row.desc}</p>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400 whitespace-nowrap">
                  sasa: {fmt(config[row.key])}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDraft((p) => ({...p, [row.key]: Math.max(0, (Number(p[row.key]) || 0) - 100)}))}
                  className="w-10 h-10 rounded-lg bg-white/10 text-lg font-bold cursor-pointer"
                >
                  −
                </button>
                <input
                  type="number"
                  min={0}
                  value={draft[row.key]}
                  onChange={(e) => setDraft((p) => ({...p, [row.key]: Number(e.target.value) || 0}))}
                  className="flex-1 rounded-lg bg-black/30 border border-white/15 px-3 py-2.5 text-sm font-mono tabular-nums text-center"
                />
                <button
                  type="button"
                  onClick={() => setDraft((p) => ({...p, [row.key]: (Number(p[row.key]) || 0) + 100}))}
                  className="w-10 h-10 rounded-lg bg-white/10 text-lg font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          ))}

          <div className="rounded-2xl bg-[#152238] border border-white/10 p-4 space-y-2">
            <label className="block text-[11px] font-bold uppercase text-zinc-300">PIN ya Admin</label>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="w-full rounded-lg bg-black/30 border border-white/15 px-3 py-2.5 text-sm tracking-widest"
            />
            <button
              type="button"
              disabled={busy || !pin.trim()}
              onClick={() => void save()}
              className="w-full py-3 rounded-xl font-extrabold text-sm disabled:opacity-50 cursor-pointer"
              style={{background: 'linear-gradient(135deg, #27aa4c, #e11d24)'}}
            >
              {busy ? 'Inahifadhi…' : 'Hifadhi Amounts'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
