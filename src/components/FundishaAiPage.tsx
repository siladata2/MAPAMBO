import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  Headphones,
  History,
  Play,
  RotateCcw,
  Search,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import {
  EQUIVALENT_ANSWERS,
  FUNDISHA_GUIDE_SCRIPT,
  FUNDISHA_LESSONS,
  FundishaLesson,
  isEquivalentAnswer,
  norm,
  rewardAmount,
  SAMPLE_COMMUNITY,
  SAMPLE_WITHDRAWALS,
} from '../data/fundishaAiData';
import { formatTZS, REGISTRATION_URL } from '../data/melozenData';
import { MelozenLogo } from './MelozenLogo';

interface FundishaAiPageProps {
  rewardOverride?: number;
  balance: number;
  onEarn: (amount: number) => void;
  onOpenWithdraw: () => void;
  onOpenHistory: () => void;
}

type ModalStage =
  | { type: 'none' }
  | {
      type: 'review';
      answer: string;
      lesson: FundishaLesson;
      isChoiceReview: boolean;
      choiceCorrect: boolean;
    }
  | {
      type: 'choice';
      lesson: FundishaLesson;
      options: string[];
      correctIdx: number;
    }
  | { type: 'fail' }
  | { type: 'reward'; lesson: FundishaLesson; amount: number }
  | { type: 'processing'; amount: number }
  | { type: 'success'; amount: number };

const COMPLETED_KEY = 'noxeratech_ai_completed_v1';
const COOLDOWN_MS = 24 * 60 * 60 * 1000;
const TASKS_PER_PAGE = 20;

const DAYS_SW = [
  'Jumapili',
  'Jumatatu',
  'Jumanne',
  'Jumatano',
  'Alhamisi',
  'Ijumaa',
  'Jumamosi',
];
const MONTHS_SW = [
  'Jan',
  'Feb',
  'Mac',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Ago',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

function formatSwahiliClock(now: Date): string {
  const date = `${DAYS_SW[now.getDay()]}, ${now.getDate()} ${MONTHS_SW[now.getMonth()]} ${now.getFullYear()}`;
  const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  return `${date} • 🕒 ${time}`;
}

function readCompletedMap(): Record<string, number> {
  try {
    const raw = localStorage.getItem(COMPLETED_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function formatRemaining(timestamp: number): string {
  const left = Math.max(0, COOLDOWN_MS - (Date.now() - timestamp));
  const h = Math.floor(left / 3600000);
  const m = Math.ceil((left % 3600000) / 60000);
  return `${h} saa ${m} dk`;
}

function base64ToWavUrl(base64: string, mimeType = 'audio/wav'): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType });
  return URL.createObjectURL(blob);
}

export function FundishaAiPage({
  rewardOverride = 0,
  balance,
  onEarn,
  onOpenWithdraw,
  onOpenHistory,
}: FundishaAiPageProps) {
  const lessonReward = (lesson: FundishaLesson): number =>
    rewardOverride > 0 ? rewardOverride : lessonReward(lesson);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [completedMap, setCompletedMap] = useState<Record<string, number>>(() =>
    readCompletedMap()
  );
  const [taskPage, setTaskPage] = useState(0);
  const [clockLabel, setClockLabel] = useState(() => formatSwahiliClock(new Date()));

  const [guidePlaying, setGuidePlaying] = useState(false);
  const [speakingLessonId, setSpeakingLessonId] = useState<string | null>(null);
  const [loadingAudioKey, setLoadingAudioKey] = useState<string | null>(null);

  const [activeLesson, setActiveLesson] = useState<FundishaLesson | null>(null);
  const [answerInput, setAnswerInput] = useState('');
  const [inputError, setInputError] = useState('');

  const [modal, setModal] = useState<ModalStage>({ type: 'none' });
  const [reviewPct, setReviewPct] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);

  const [withdrawalIndices, setWithdrawalIndices] = useState<number[]>([0, 4, 9]);

  const reviewTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const processTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioAbortRef = useRef<AbortController | null>(null);
  const audioCacheRef = useRef<Map<string, string>>(new Map());

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(null), 4000);
  };

  const stopAudioPlayback = () => {
    if (audioAbortRef.current) {
      audioAbortRef.current.abort();
      audioAbortRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setLoadingAudioKey(null);
    setGuidePlaying(false);
    setSpeakingLessonId(null);
  };

  useEffect(() => {
    const clockInterval = setInterval(() => {
      setClockLabel(formatSwahiliClock(new Date()));
    }, 10000);

    const sampleInterval = setInterval(() => {
      setWithdrawalIndices((prev) =>
        prev.map(() => Math.floor(Math.random() * SAMPLE_WITHDRAWALS.length))
      );
    }, 14000);

    const cacheMap = audioCacheRef.current;

    return () => {
      stopAudioPlayback();
      cacheMap.forEach((url) => URL.revokeObjectURL(url));
      cacheMap.clear();
      clearInterval(clockInterval);
      clearInterval(sampleInterval);
      if (reviewTimerRef.current) clearTimeout(reviewTimerRef.current);
      if (processTimerRef.current) clearTimeout(processTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const orderedLessons = useMemo(() => {
    const d = new Date();
    const dateStr = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    let seed = 0;
    for (const ch of dateStr) {
      seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
    }
    const shift = seed % FUNDISHA_LESSONS.length;
    return [
      ...FUNDISHA_LESSONS.slice(shift),
      ...FUNDISHA_LESSONS.slice(0, shift),
    ];
  }, []);

  const totalPages = Math.max(1, Math.ceil(orderedLessons.length / TASKS_PER_PAGE));
  const currentLessons = useMemo(() => {
    const offset = taskPage * TASKS_PER_PAGE;
    return orderedLessons.slice(offset, offset + TASKS_PER_PAGE);
  }, [orderedLessons, taskPage]);

  const speakWithGeminiTts = async (
    key: string,
    text: string,
    onStart: () => void,
    onFinish: () => void
  ) => {
    stopAudioPlayback();
    setLoadingAudioKey(key);

    const controller = new AbortController();
    audioAbortRef.current = controller;

    try {
      let audioUrl = audioCacheRef.current.get(text);
      if (!audioUrl) {
        const response = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text }),
          signal: controller.signal,
        });

        const data = (await response.json()) as {
          audioBase64?: string;
          mimeType?: string;
          error?: string;
        };

        if (!response.ok || !data.audioBase64) {
          throw new Error(data.error || 'Imeshindwa kupata sauti.');
        }

        audioUrl = base64ToWavUrl(data.audioBase64, data.mimeType || 'audio/wav');
        audioCacheRef.current.set(text, audioUrl);
      }

      if (controller.signal.aborted) return;

      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      setLoadingAudioKey(null);
      onStart();

      audio.onended = () => {
        if (audioRef.current === audio) {
          audioRef.current = null;
        }
        onFinish();
      };

      audio.onerror = () => {
        if (audioRef.current === audio) {
          audioRef.current = null;
        }
        onFinish();
        showToast('Imeshindwa kucheza sauti. Jaribu tena.');
      };

      await audio.play();
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') return;
      setLoadingAudioKey(null);
      onFinish();
      showToast(
        err instanceof Error
          ? err.message
          : 'Imeshindwa kuunganisha sauti ya Kiswahili.'
      );
    }
  };

  const handleToggleGuideAudio = () => {
    if (guidePlaying || loadingAudioKey === 'guide') {
      stopAudioPlayback();
      return;
    }
    void speakWithGeminiTts(
      'guide',
      FUNDISHA_GUIDE_SCRIPT,
      () => setGuidePlaying(true),
      () => setGuidePlaying(false)
    );
  };

  const handlePlayLessonAudio = (lesson: FundishaLesson) => {
    if (speakingLessonId === lesson.id || loadingAudioKey === lesson.id) {
      stopAudioPlayback();
      return;
    }
    void speakWithGeminiTts(
      lesson.id,
      lesson.audioText,
      () => setSpeakingLessonId(lesson.id),
      () => setSpeakingLessonId(null)
    );
  };

  const runReviewFlow = (
    answer: string,
    lesson: FundishaLesson,
    isChoiceReview: boolean,
    choiceCorrect: boolean
  ) => {
    if (reviewTimerRef.current) clearTimeout(reviewTimerRef.current);
    setReviewPct(0);
    setModal({
      type: 'review',
      answer,
      lesson,
      isChoiceReview,
      choiceCorrect,
    });

    const totalMs = 9500 + Math.floor(Math.random() * 3000);
    const startedAt = Date.now();

    const step = () => {
      const elapsed = Date.now() - startedAt;
      const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
      setReviewPct(pct);

      if (elapsed < totalMs) {
        reviewTimerRef.current = setTimeout(step, 160);
        return;
      }

      if (isChoiceReview) {
        if (choiceCorrect) {
          setModal({
            type: 'reward',
            lesson,
            amount: lessonReward(lesson),
          });
        } else {
          setModal({ type: 'fail' });
        }
        return;
      }

      const matched =
        isEquivalentAnswer(lesson, answer) ||
        norm(answer) === norm(lesson.audioText);

      if (matched || EQUIVALENT_ANSWERS[lesson.id]?.some((v) => norm(v) === norm(answer))) {
        setModal({
          type: 'reward',
          lesson,
          amount: lessonReward(lesson),
        });
      } else {
        const distractors = FUNDISHA_LESSONS.filter(
          (x) => x.id !== lesson.id && norm(x.correct) !== norm(lesson.correct)
        )
          .sort(() => Math.random() - 0.5)
          .slice(0, 2)
          .map((x) => x.correct);
        const options = [lesson.correct, ...distractors].sort(
          () => Math.random() - 0.5
        );
        const correctIdx = options.indexOf(lesson.correct);
        setSelectedChoice(null);
        setModal({
          type: 'choice',
          lesson,
          options,
          correctIdx,
        });
      }
    };

    step();
  };

  const handleSubmitAnswer = () => {
    if (!activeLesson) return;
    const clean = answerInput.trim();
    if (!norm(clean)) {
      setInputError('Andika jibu kwanza.');
      return;
    }
    setInputError('');
    runReviewFlow(clean, activeLesson, false, false);
  };

  const handleSubmitChoice = () => {
    if (modal.type !== 'choice' || selectedChoice === null) return;
    const { lesson, options, correctIdx } = modal;
    const chosenText = options[selectedChoice];
    const isCorrect = selectedChoice === correctIdx;
    runReviewFlow(chosenText, lesson, true, isCorrect);
  };

  const handleConfirmReward = () => {
    if (modal.type !== 'reward') return;
    const { lesson, amount } = modal;
    setModal({ type: 'processing', amount });

    if (processTimerRef.current) clearTimeout(processTimerRef.current);
    processTimerRef.current = setTimeout(() => {
      const lastCompleted = completedMap[lesson.id] || 0;
      const alreadyCooling = lastCompleted > 0 && Date.now() - lastCompleted < COOLDOWN_MS;
      if (!alreadyCooling) {
        const nextMap = { ...completedMap, [lesson.id]: Date.now() };
        setCompletedMap(nextMap);
        try {
          localStorage.setItem(COMPLETED_KEY, JSON.stringify(nextMap));
        } catch {
          // Ignore storage error
        }
        onEarn(amount);
      }
      setModal({ type: 'success', amount });
    }, 3500);
  };

  const closeModalAndBack = () => {
    if (reviewTimerRef.current) clearTimeout(reviewTimerRef.current);
    if (processTimerRef.current) clearTimeout(processTimerRef.current);
    setModal({ type: 'none' });
    setActiveLesson(null);
    setAnswerInput('');
    setInputError('');
  };

  return (
    <div className="min-h-screen bg-[#050608] pb-28 text-[#f7fbff]">
      {toastMsg && (
        <div
          role="status"
          className="fixed left-1/2 top-16 z-50 w-[min(92vw,340px)] -translate-x-1/2 rounded-2xl border border-[#00c48c] bg-[#0c352c] px-4 py-3 text-center text-xs font-bold text-white shadow-2xl"
        >
          {toastMsg}
        </div>
      )}

      <div className="mx-auto max-w-lg px-4 pt-4">
        <header className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <MelozenLogo size="sm" />
            <div className="truncate text-lg font-black tracking-tight text-white">
              NOXERA<span className="text-[#4fe3aa]">TECH</span>{' '}
              <span className="text-xs font-bold text-[#1cd8d2]">AI</span>
            </div>
          </div>
          <span className="rounded-full border border-[#1cd8d2]/30 bg-[#0b2538] px-3 py-1 text-[11px] font-bold text-[#4fe3aa]">
            Kiswahili AI Lab
          </span>
        </header>

        {/* Balance & Transaction History */}
        {!activeLesson && (
          <>
            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#616872] bg-gradient-to-br from-[#171a20] to-[#0d1015] p-4 shadow-lg">
              <div>
                <span className="text-xs font-medium text-slate-300">
                  Malipo ya kazi
                </span>
                <strong className="mt-0.5 block text-2xl font-extrabold text-white tabular-nums">
                  {formatTZS(balance)}
                </strong>
              </div>
              <button
                type="button"
                onClick={onOpenWithdraw}
                className="min-h-[42px] rounded-xl bg-[#45dda5] px-4 py-2 text-xs font-extrabold text-[#082d27] transition hover:brightness-105 active:scale-95 whitespace-nowrap"
              >
                Toa Pesa
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenHistory}
              className="mt-2.5 flex min-h-[40px] w-full items-center gap-2.5 rounded-xl border border-slate-300/40 bg-gradient-to-r from-[#f7f8fa] to-[#e9edf1] px-3 py-2 text-left text-xs font-bold text-[#263442] shadow transition hover:brightness-95"
            >
              <span className="grid size-6 place-items-center rounded-md bg-[#dce4eb] text-[#263e53]">
                <History className="size-3.5" aria-hidden="true" />
              </span>
              <span>Historia ya Miamala</span>
              <ChevronRight className="ml-auto size-4 text-[#526171]" />
            </button>
          </>
        )}

        {/* Home View inside Fundisha AI */}
        {!activeLesson ? (
          <>
            <section className="mt-4 rounded-3xl border border-[#146c6a] bg-gradient-to-br from-[#052339] via-[#063d3a] to-[#006444] p-5 shadow-xl">
              <div className="text-[11px] font-extrabold tracking-widest text-[#7cf3cb]">
                KISWAHILI • AJIRA • TEKNOLOJIA
              </div>
              <h1 className="mt-2.5 text-2xl sm:text-3xl font-black leading-tight text-white">
                Fundisha AI kuelewa Kiswahili!
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-[#d9e6ed]">
                Tumia ujuzi wako wa Kiswahili kushiriki katika mazoezi ya kusikiliza sauti, kuandika sentensi na kusaidia kuboresha uelewa wa akili bandia katika lugha yetu.
              </p>

              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#1cd8d2]/50 bg-gradient-to-r from-[#064D35] to-[#073C2D] px-4 py-2.5 text-sm sm:text-base font-extrabold text-[#7cf3cb] shadow-md transition hover:brightness-110 active:scale-[0.99]"
              >
                <span>👤 Fungua Account Hapa</span>
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
            </section>

            {/* Audio Guide & Clock */}
            <div className="mt-3 space-y-2.5">
              <button
                type="button"
                onClick={handleToggleGuideAudio}
                aria-pressed={guidePlaying}
                className="flex min-h-[50px] w-full items-center justify-between gap-3 rounded-2xl border border-[#1cd8d2]/50 bg-[#0b2538] px-4 py-2.5 text-left text-white shadow transition hover:border-[#45dda5]"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Headphones className="size-5 shrink-0 text-[#45dda5]" aria-hidden="true" />
                  <span className="truncate text-xs sm:text-sm font-extrabold">
                    {loadingAudioKey === 'guide'
                      ? 'Inaandaa Mwongozo...'
                      : 'Sikiliza Mwongozo kabla ya kuanza'}
                  </span>
                </span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#45dda5] text-[#052922]">
                  {guidePlaying || loadingAudioKey === 'guide' ? (
                    <Square className="size-3.5 fill-current" />
                  ) : (
                    <Play className="size-3.5 fill-current translate-x-0.5" />
                  )}
                </span>
              </button>

              <div className="rounded-full border border-[#292d36] bg-[#030303] px-3 py-2 text-center text-xs font-bold text-white shadow-[0_0_10px_rgba(27,143,121,0.3)]">
                {clockLabel}
              </div>

              <p className="text-center text-xs text-slate-300">
                Chagua zoezi kisha bonyeza <strong className="text-white">Fungua</strong>
              </p>
            </div>

            {/* 2-Column Exercises Grid */}
            <div className="mt-3 grid grid-cols-2 gap-3">
              {currentLessons.map((lesson, idx) => {
                const lastDone = completedMap[lesson.id] || 0;
                const isCooling =
                  lastDone > 0 && Date.now() - lastDone < COOLDOWN_MS;
                const num = parseInt(lesson.id.replace(/\D/g, ''), 10) || idx + 1;
                const reward = lessonReward(lesson);

                return (
                  <article
                    key={lesson.id}
                    className={`flex flex-col justify-between gap-2 rounded-2xl border p-3 shadow-md ${
                      isCooling
                        ? 'border-emerald-300 bg-[#f1f6f3] text-[#111]'
                        : 'border-[#e1e5e9] bg-white text-[#0a0c0e]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-extrabold text-[#087e3e]">
                          ZOEZI {String(num).padStart(2, '0')} • {lesson.type}
                        </span>
                        {!isCooling && num <= 3 && (
                          <span className="rounded bg-[#087e3e]/15 px-1.5 py-0.5 text-[9px] font-black text-[#087e3e]">
                            MPYA
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs font-extrabold leading-snug text-[#0a0c0e]">
                        Bonyeza Fungua kisha andika ulichosikia.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="rounded-xl border-2 border-[#b87700] bg-gradient-to-b from-[#ffc400] via-[#f5a900] to-[#dc8700] px-2 py-1.5 text-center text-xs font-black text-[#100c00] shadow-inner tabular-nums">
                        {formatTZS(reward)}
                      </div>

                      {isCooling ? (
                        <div className="rounded-xl bg-[#087e3e]/10 px-2 py-2 text-center text-[11px] font-extrabold text-[#087e3e]">
                          ✓ Complete • {formatRemaining(lastDone)}
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveLesson(lesson);
                            setAnswerInput('');
                            setInputError('');
                          }}
                          className="min-h-[40px] w-full rounded-xl border border-[#008a2e] bg-gradient-to-b from-[#00f96a] via-[#00d84b] to-[#00a933] px-2 py-2 text-xs font-black text-[#001d0c] shadow transition hover:brightness-105 active:scale-95"
                        >
                          Fungua →
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Pagination */}
            <nav
              aria-label="Kurasa za kazi"
              className="mt-6 flex flex-wrap items-center justify-center gap-1.5"
            >
              <button
                type="button"
                disabled={taskPage === 0}
                onClick={() => setTaskPage((p) => Math.max(0, p - 1))}
                className="min-h-[38px] rounded-xl border border-[#536977] bg-[#14202a] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-35"
              >
                ‹ Back
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setTaskPage(i)}
                  className={`min-h-[38px] min-w-[36px] rounded-xl border px-2.5 py-1.5 text-xs font-bold ${
                    i === taskPage
                      ? 'border-[#00dba5] bg-[#00dba5] text-[#03282a]'
                      : 'border-[#536977] bg-[#14202a] text-white'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                type="button"
                disabled={taskPage >= totalPages - 1}
                onClick={() => setTaskPage((p) => Math.min(totalPages - 1, p + 1))}
                className="min-h-[38px] rounded-xl border border-[#536977] bg-[#14202a] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-35"
              >
                Next ›
              </button>
            </nav>

            {/* Recent Activity & Community Comments */}
            <section className="mt-8 space-y-4">
              <div className="rounded-3xl border border-[#2279a6] bg-gradient-to-br from-[#0a2343] to-[#092e53] p-5 shadow-lg">
                <h2 className="text-lg font-extrabold text-white">
                  💵 Miamala ya Hivi Karibuni
                </h2>
                <div className="mt-3 space-y-2.5">
                  {withdrawalIndices.map((idx, slot) => {
                    const [phone, amt] =
                      SAMPLE_WITHDRAWALS[idx % SAMPLE_WITHDRAWALS.length];
                    return (
                      <div
                        key={slot}
                        className="rounded-2xl border border-[#1b5270] bg-[#071a32] px-3.5 py-2.5"
                      >
                        <div className="text-sm font-bold tracking-wide text-[#f0f8ff]">
                          {phone}
                        </div>
                        <div className="mt-0.5 text-xs font-semibold text-[#54e6a8]">
                          Hongera, umetoa {formatTZS(amt)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl border border-[#2279a6] bg-gradient-to-br from-[#0a2343] to-[#092e53] p-5 shadow-lg">
                <h2 className="text-lg font-extrabold text-white">💬 Maoni</h2>
                <div className="mt-3 space-y-2.5">
                  {SAMPLE_COMMUNITY.map(([user, msg]) => (
                    <div
                      key={user}
                      className="flex gap-3 rounded-2xl border border-[#1c4669] bg-[#071a32] p-3"
                    >
                      <div className="grid size-9 shrink-0 place-items-center rounded-full bg-[#114b70] text-sm font-extrabold text-[#b5f8ff]">
                        {user[1]?.toUpperCase() || 'M'}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#78edcf]">
                          {user}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#e3f0f9]">
                          {msg}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        ) : (
          /* Exercise Detail View */
          <section className="mt-6">
            <div className="rounded-3xl border-2 border-[#08aa64] bg-white p-5 text-center text-[#0a0c0e] shadow-2xl">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#086a2c]">
                ZOEZI • {activeLesson.type}
              </span>
              <h2 className="mt-2.5 text-xl font-extrabold leading-snug text-[#0b1013]">
                {activeLesson.q}
              </h2>

              <div className="mt-4 rounded-2xl border border-[#ff9292] bg-gradient-to-b from-[#ffe9e9] to-[#ffd5d5] p-3">
                <button
                  type="button"
                  onClick={() => handlePlayLessonAudio(activeLesson)}
                  className="flex min-h-[56px] w-full items-center justify-center gap-3 rounded-xl border-2 border-[#ff5555] bg-gradient-to-b from-[#ff2525] via-[#e90000] to-[#b90000] px-4 py-3 text-base font-black text-white shadow-[0_0_16px_rgba(255,37,37,0.45)] transition active:scale-95"
                >
                  <Volume2 className="size-6 shrink-0" aria-hidden="true" />
                  <span>
                    {loadingAudioKey === activeLesson.id
                      ? 'Inaandaa Sauti...'
                      : speakingLessonId === activeLesson.id
                        ? 'Inasoma Sauti...'
                        : 'Sikiliza Sauti'}
                  </span>
                  <span aria-hidden="true" className="text-xl">
                    👆
                  </span>
                </button>
                <p className="mt-2 text-xs font-bold text-[#12363c]">
                  Unaweza kusikiliza tena kabla ya kuandika.
                </p>
              </div>

              <div className="mt-4 rounded-xl border-2 border-[#b87700] bg-gradient-to-b from-[#ffc400] via-[#f5a900] to-[#dc8700] px-3 py-2.5 text-sm font-black text-[#100c00] tabular-nums">
                Malipo: {formatTZS(rewardAmount(activeLesson))}
              </div>

              <div className="mt-4 space-y-3">
                <input
                  type="text"
                  value={answerInput}
                  onChange={(e) => {
                    setAnswerInput(e.target.value);
                    if (inputError) setInputError('');
                  }}
                  placeholder="Andika hapa..."
                  autoComplete="off"
                  aria-label="Andika jibu lako hapa"
                  className="w-full rounded-xl border-2 border-[#2abf73] bg-white px-4 py-3.5 text-base font-semibold text-[#111] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#09c44e]"
                />

                {inputError && (
                  <p className="text-xs font-bold text-rose-600">{inputError}</p>
                )}

                <button
                  type="button"
                  onClick={handleSubmitAnswer}
                  className="min-h-[50px] w-full rounded-xl border border-[#008a2e] bg-gradient-to-b from-[#00f96a] via-[#00d84b] to-[#00a933] px-4 py-3 text-base font-black text-[#001d0c] shadow transition hover:brightness-105 active:scale-95"
                >
                  Thibitisha Jibu
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                stopAudioPlayback();
                setActiveLesson(null);
                setAnswerInput('');
                setInputError('');
              }}
              className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-xl border border-[#3689ca] bg-[#152a35] px-4 py-3 text-sm font-bold text-white transition hover:brightness-110"
            >
              ← Rudi Nyuma
            </button>
          </section>
        )}
      </div>

      {/* Review Modal */}
      {modal.type === 'review' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-enter w-full max-w-sm rounded-3xl border-2 border-[#42aaff] bg-gradient-to-b from-[#061722] to-[#020c14] p-5 shadow-2xl">
            <button
              type="button"
              onClick={closeModalAndBack}
              aria-label="Funga"
              className="ml-auto grid size-8 place-items-center rounded-full text-slate-300 hover:bg-white/10"
            >
              <X className="size-5" />
            </button>

            <div className="mt-1 text-center text-3xl font-extrabold tracking-tight">
              <span className="text-[#4285f4]">G</span>
              <span className="text-[#ea4335]">o</span>
              <span className="text-[#fbbc05]">o</span>
              <span className="text-[#4285f4]">g</span>
              <span className="text-[#34a853]">l</span>
              <span className="text-[#ea4335]">e</span>
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-full bg-white px-3.5 py-2.5 text-sm font-semibold text-[#151515]">
              <Search className="size-4 shrink-0 text-slate-500" aria-hidden="true" />
              <span className="flex-1 truncate">{modal.answer}</span>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-slate-300">
              <span className="rounded-full bg-[#1687ff] px-3 py-1 font-bold text-white">
                All
              </span>
              <span>Images</span>
              <span>Videos</span>
              <span>News</span>
            </div>

            <div className="mt-4 rounded-2xl border border-[#00c999] bg-[#06342d] p-3.5">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <span className="text-xl font-black text-[#4285f4]">G</span>
                <span>
                  {reviewPct < 30
                    ? 'Inachambua swali...'
                    : reviewPct < 60
                      ? 'Inatafuta jibu sahihi...'
                      : reviewPct < 90
                        ? 'Inalinganisha jibu na swali...'
                        : 'Inakamilisha ukaguzi...'}
                </span>
              </div>
              <p className="mt-1 pl-6 text-xs text-[#b3e4d4]">
                Inalinganisha jibu uliloandika na sauti.
              </p>
            </div>

            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#29404a]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#148cff] to-[#64e4ff] transition-all duration-200"
                style={{ width: `${reviewPct}%` }}
              />
            </div>
            <p className="mt-1.5 text-right text-xs font-bold text-[#eaf8ff] tabular-nums">
              {reviewPct}%
            </p>
          </div>
        </div>
      )}

      {/* Choice Modal (Mismatch Disambiguation) */}
      {modal.type === 'choice' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-enter w-full max-w-md rounded-3xl border-2 border-[#00d9a7] bg-gradient-to-b from-[#061b29] to-[#03131d] p-5 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setModal({ type: 'none' })}
              aria-label="Funga"
              className="ml-auto grid size-8 place-items-center rounded-full text-slate-300 hover:bg-white/10"
            >
              <X className="size-5" />
            </button>

            <div className="mx-auto grid size-12 place-items-center rounded-full border-2 border-[#ff424b] bg-[#ad0715] text-white shadow">
              <RotateCcw className="size-6" />
            </div>
            <h3 className="mt-3 text-xl font-black text-[#ff424b]">
              Tofauti Imegunduliwa
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#e5eef2]">
              Sentensi uliyoandika haijalingana na sauti iliyochambuliwa. Chagua sentensi sahihi.
            </p>

            <div className="mt-3 rounded-xl border border-[#00a77f] bg-[#062c32] p-3 text-xs font-bold text-white">
              Chagua sentensi uliyosikia kwenye sauti.
            </div>

            <div className="mt-3 space-y-2 text-left">
              {modal.options.map((option, idx) => {
                const chosen = selectedChoice === idx;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedChoice(idx)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3 text-xs font-semibold text-white transition ${
                      chosen
                        ? 'border-2 border-[#00e6a6] bg-[#064b40]'
                        : 'border-[#008c70] bg-[#062b2d]'
                    }`}
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#079a6e] font-black">
                      {'ABC'[idx]}
                    </span>
                    <span className="flex-1">{option}</span>
                    <span className="text-base text-[#00e6a6]">
                      {chosen ? '●' : '○'}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={selectedChoice === null}
              onClick={handleSubmitChoice}
              className="mt-4 min-h-[46px] w-full rounded-xl bg-gradient-to-b from-[#06e59e] to-[#00ad70] px-4 py-2.5 text-sm font-black text-[#002c23] disabled:opacity-40"
            >
              Thibitisha Chaguo
            </button>
            <button
              type="button"
              onClick={() => setModal({ type: 'none' })}
              className="mt-2 min-h-[38px] w-full text-xs font-semibold text-slate-400 hover:text-white"
            >
              Rudi
            </button>
          </div>
        </div>
      )}

      {/* Fail Modal */}
      {modal.type === 'fail' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-enter w-full max-w-xs rounded-2xl border-2 border-[#ff5269] bg-[#050d14] p-5 text-center shadow-2xl">
            <div className="text-4xl font-black text-[#ff5269]">✖</div>
            <h3 className="mt-2 text-lg font-extrabold text-white">
              Imeshindwa Kuthibitisha!
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Mfumo umeshindwa kupata jibu sahihi kupitia Research. Tafadhali jaribu kazi nyingine.
            </p>
            <button
              type="button"
              onClick={closeModalAndBack}
              className="mt-4 min-h-[42px] w-full rounded-xl bg-[#ff8795] px-4 py-2 text-xs font-black text-[#24070c]"
            >
              Rudi
            </button>
          </div>
        </div>
      )}

      {/* Reward Modal */}
      {modal.type === 'reward' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-enter w-full max-w-xs rounded-2xl border-2 border-[#00e895] bg-[#050d14] p-5 text-center shadow-2xl">
            <div className="text-4xl font-black text-[#00e895]">✔</div>
            <h3 className="mt-2 text-2xl font-extrabold text-[#06e8b4]">
              Hongera!
            </h3>
            <div className="mt-3 rounded-xl border border-[#078c69] bg-[#073c31] p-3">
              <span className="block text-xs font-semibold text-[#e4f9f0]">
                Umepokea
              </span>
              <strong className="mt-1 block text-2xl font-black text-white tabular-nums">
                {formatTZS(modal.amount)}
              </strong>
            </div>
            <button
              type="button"
              onClick={handleConfirmReward}
              className="mt-4 min-h-[46px] w-full rounded-xl bg-[#04dfaa] px-4 py-2.5 text-sm font-black text-[#052e29] transition hover:brightness-105"
            >
              Thibitisha Malipo
            </button>
            <button
              type="button"
              onClick={closeModalAndBack}
              className="mt-2 min-h-[36px] w-full text-xs font-semibold text-slate-400 hover:text-white"
            >
              ← Rudi Nyuma
            </button>
          </div>
        </div>
      )}

      {/* Processing Modal */}
      {modal.type === 'processing' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-60 rounded-2xl border border-[#b7edc7] bg-white p-6 text-center text-[#14532d] shadow-2xl">
            <div className="mx-auto size-8 animate-spin rounded-full border-4 border-[#d9f4df] border-t-[#079b45]" />
            <b className="mt-3 block text-base">Inathibitisha...</b>
            <span className="mt-1 block text-xs text-slate-500">
              Tafadhali subiri kidogo.
            </span>
          </div>
        </div>
      )}

      {/* Reward Success Modal */}
      {modal.type === 'success' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-enter relative w-full max-w-xs overflow-hidden rounded-2xl border-2 border-[#16a34a] bg-white p-5 text-center text-[#111827] shadow-2xl">
            <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#087b2b] via-[#8eea35] to-[#16a34a]" />
            <div className="mx-auto mt-2 grid size-12 place-items-center rounded-full bg-gradient-to-br from-[#22c55e] to-[#07852f] text-2xl font-black text-white shadow">
              ✓
            </div>
            <h3 className="mt-2 text-2xl font-black text-[#07852f]">Hongera!</h3>
            <p className="mt-1 text-xs font-medium text-slate-700">
              Malipo yametumwa kwenye salio lako.
            </p>
            <div className="mt-3 rounded-xl border border-[#86e69b] bg-[#eaffec] px-3 py-2.5">
              <span className="text-xs font-semibold text-[#166534]">Kiasi: </span>
              <strong className="text-xl font-black text-[#087b2b] tabular-nums">
                {formatTZS(modal.amount)}
              </strong>
            </div>
            <button
              type="button"
              onClick={closeModalAndBack}
              className="mt-4 min-h-[44px] w-full rounded-xl bg-gradient-to-b from-[#0aa83e] to-[#087b2b] px-4 py-2.5 text-sm font-extrabold text-white shadow"
            >
              ✓ &nbsp; Sawa
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
