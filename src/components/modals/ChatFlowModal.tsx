import { useEffect, useRef, useState } from 'react';
import { Send, X } from 'lucide-react';
import { ChatMessage, DurationRate, Guest } from '../../types';
import {
  DURATION_RATES,
  formatTZS,
} from '../../data/melozenData';
import {
  createGuestIntroMessages,
  createInitialGuestChatState,
  generateHumanGuestReply,
  GuestChatState,
} from '../../data/guestChatEngine';
import { GuestAvatar } from '../GuestAvatar';

interface ChatFlowModalProps {
  guest: Guest | null;
  rates?: DurationRate[];
  onClose: () => void;
  onCompletePayout: (amount: number) => void;
}

type FlowStep =
  | 'offline'
  | 'connecting'
  | 'question'
  | 'declined'
  | 'durations'
  | 'chat';

function formatMessageTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export function ChatFlowModal({
  guest,
  rates,
  onClose,
  onCompletePayout,
}: ChatFlowModalProps) {
  const [step, setStep] = useState<FlowStep>('connecting');
  const [selectedRate, setSelectedRate] = useState<DurationRate | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [payoutAwarded, setPayoutAwarded] = useState(false);
  const chatStateRef = useRef<GuestChatState>(createInitialGuestChatState());
  const introTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const readTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const typingDelayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const clearPendingChatTasks = () => {
    if (introTimerRef.current) {
      clearTimeout(introTimerRef.current);
      introTimerRef.current = null;
    }
    if (readTimerRef.current) {
      clearTimeout(readTimerRef.current);
      readTimerRef.current = null;
    }
    if (typingDelayTimerRef.current) {
      clearTimeout(typingDelayTimerRef.current);
      typingDelayTimerRef.current = null;
    }
  };

  useEffect(() => {
    clearPendingChatTasks();

    if (!guest) return;
    setSelectedRate(null);
    setSecondsLeft(0);
    setMessages([]);
    setInputValue('');
    setIsTyping(false);
    setPayoutAwarded(false);
    chatStateRef.current = createInitialGuestChatState();

    if (!guest.isOnline) {
      setStep('offline');
      return;
    }

    setStep('connecting');
    const timer = setTimeout(() => {
      setStep('question');
    }, 1500);

    return () => {
      clearTimeout(timer);
      clearPendingChatTasks();
    };
  }, [guest]);

  useEffect(() => {
    if (step !== 'chat' || payoutAwarded) return;
    if (secondsLeft <= 0 && selectedRate) {
      clearPendingChatTasks();
      setIsTyping(false);
      setPayoutAwarded(true);
      onCompletePayout(selectedRate.amount);
      return;
    }

    const interval = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [step, secondsLeft, selectedRate, payoutAwarded, onCompletePayout]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, payoutAwarded]);

  if (!guest) return null;

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const scheduleGuestReply = (combinedUserText: string) => {
    if (!guest || payoutAwarded) return;

    if (readTimerRef.current) {
      clearTimeout(readTimerRef.current);
      readTimerRef.current = null;
    }
    if (typingDelayTimerRef.current) {
      clearTimeout(typingDelayTimerRef.current);
      typingDelayTimerRef.current = null;
    }

    const replyText = generateHumanGuestReply(
      guest,
      combinedUserText,
      chatStateRef.current
    );

    // Show typing indicator for 20-25 seconds as requested
    const typingDuration = 20000 + Math.floor(Math.random() * 5001);
    setIsTyping(true);

    typingDelayTimerRef.current = setTimeout(() => {
      typingDelayTimerRef.current = null;
      const guestMsg: ChatMessage = {
        id: `g-${Date.now()}`,
        sender: 'guest',
        text: replyText,
        timestamp: formatMessageTime(),
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, guestMsg]);
    }, typingDuration);
  };

  const handleSelectDuration = (rate: DurationRate) => {
    if (!guest) return;
    clearPendingChatTasks();
    chatStateRef.current = createInitialGuestChatState();
    setSelectedRate(rate);
    setSecondsLeft(rate.seconds);
    setMessages([]);
    setStep('chat');
    setIsTyping(true);

    const introDelay = 20000 + Math.floor(Math.random() * 5001);
    introTimerRef.current = setTimeout(() => {
      introTimerRef.current = null;
      const introLines = createGuestIntroMessages(guest);
      const introMsgs: ChatMessage[] = introLines.map((line, index) => ({
        id: `g-intro-${Date.now()}-${index}`,
        sender: 'guest',
        text: line,
        timestamp: formatMessageTime(),
      }));
      setIsTyping(false);
      setMessages(introMsgs);
    }, introDelay);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || payoutAwarded) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: formatMessageTime(),
    };

    // Group rapid consecutive user messages if the guest hasn't replied yet
    const recentUserTexts: string[] = [];
    for (let i = messages.length - 1; i >= 0; i -= 1) {
      if (messages[i].sender === 'user') {
        recentUserTexts.unshift(messages[i].text);
      } else {
        break;
      }
    }
    recentUserTexts.push(trimmed);

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    scheduleGuestReply(recentUserTexts.join(' '));
  };

  const headerTitle =
    step === 'offline' || step === 'connecting'
      ? guest.name
      : step === 'question' || step === 'declined'
      ? 'Swali moja kabla ya kuanza'
      : step === 'durations'
      ? 'Chagua muda — Chati'
      : `Chati na ${guest.name}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="chat-flow-title"
    >
      <div className="modal-enter flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#152132] shadow-2xl">
        <div className="flex shrink-0 items-center justify-between bg-[#1cd8d2] px-5 py-3.5 text-[#071921]">
          <h3 id="chat-flow-title" className="text-base font-extrabold">
            {headerTitle}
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

        {step === 'offline' && (
          <div className="p-6 text-center">
            <div className="mx-auto w-fit">
              <GuestAvatar guest={guest} className="size-40" rounded="square" />
            </div>
            <h4 className="mt-4 text-lg font-extrabold text-white">
              {guest.name}, {guest.age} {guest.flag}
            </h4>
            <p className="mt-0.5 text-sm text-slate-400">{guest.country}</p>
            <p className="mt-4 text-sm font-semibold leading-relaxed text-[#ef4444]">
              {guest.name} hayupo online kwa sasa. Tafadhali chagua mwingine aliye online.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-[#1cd8d2] px-4 py-3 text-sm font-extrabold text-[#071921] shadow-md transition hover:brightness-105 active:scale-95"
            >
              Chagua Mwingine
            </button>
          </div>
        )}

        {step === 'connecting' && (
          <div className="p-6 text-center">
            <div className="mx-auto w-fit">
              <GuestAvatar guest={guest} className="size-40" rounded="square" />
            </div>
            <h4 className="mt-4 text-lg font-extrabold text-white">
              {guest.name}, {guest.age} {guest.flag}
            </h4>
            <p className="mt-0.5 text-sm text-slate-400">{guest.country}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-200">
              Umemchagua kuchati na{' '}
              <span className="font-bold text-[#1cd8d2]">{guest.name}</span> —
              subiri tunakuunganisha naye. Tafadhali subiri...
            </p>
            <div className="mx-auto mt-5 size-9 animate-spin rounded-full border-[3px] border-white/15 border-t-[#1cd8d2]" />
          </div>
        )}

        {step === 'question' && (
          <div className="p-6 text-center">
            <div className="mx-auto w-fit">
              <GuestAvatar guest={guest} className="size-20" rounded="square" />
            </div>
            <h4 className="mt-5 text-lg font-extrabold text-white">
              Je, unafahamu Kiswahili?
            </h4>
            <p className="mt-1.5 text-sm text-slate-400">
              {guest.name} anataka kufundishwa Kiswahili.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setStep('declined')}
                className="min-h-[48px] rounded-2xl border border-white/15 bg-[#0e1829] px-4 py-3 text-sm font-bold text-slate-200 transition hover:bg-white/10 active:scale-95"
              >
                Hapana
              </button>
              <button
                type="button"
                onClick={() => setStep('durations')}
                className="min-h-[48px] rounded-2xl bg-[#1cd8d2] px-4 py-3 text-sm font-extrabold text-[#071921] shadow-md transition hover:brightness-105 active:scale-95"
              >
                Ndio
              </button>
            </div>
          </div>
        )}

        {step === 'declined' && (
          <div className="p-6 text-center">
            <p className="text-base font-bold text-white">
              Samahani, lazima ufahamu Kiswahili
            </p>
            <p className="mt-2 text-sm text-slate-300">
              {guest.name} anahitaji mwalimu anayezungumza Kiswahili. Chagua mgeni mwingine au jaribu tena ukipenda.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-[#1cd8d2] px-4 py-3 text-sm font-extrabold text-[#071921]"
            >
              Sawa
            </button>
          </div>
        )}

        {step === 'durations' && (
          <div className="overflow-y-auto p-5">
            <div className="flex items-center gap-3 pb-4 border-b border-white/10">
              <GuestAvatar guest={guest} className="size-12" rounded="full" />
              <div>
                <p className="text-sm font-extrabold text-white">
                  {guest.name}, {guest.age} {guest.flag}
                </p>
                <p className="text-xs font-semibold text-[#22c55e]">Online</p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-300">
              Chagua muda utakaozungumza na kiasi utakacholipwa mwishoni.
            </p>

            <div className="mt-3 space-y-2.5">
              {(rates ?? DURATION_RATES).map((rate) => (
                <button
                  key={rate.id}
                  type="button"
                  onClick={() => handleSelectDuration(rate)}
                  className="flex min-h-[50px] w-full items-center justify-between rounded-2xl border border-white/10 bg-[#182538] px-4 py-3 transition hover:border-[#1cd8d2]/50 hover:bg-[#1d2c42] active:scale-[0.99]"
                >
                  <span className="text-sm font-extrabold text-white">
                    {rate.label}
                  </span>
                  <span className="rounded-full bg-[#00c48c]/15 px-3 py-1 text-xs font-extrabold text-[#00c48c] tabular-nums">
                    {formatTZS(rate.amount)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'chat' && selectedRate && (
          <div className="flex min-h-[420px] flex-1 flex-col overflow-hidden">
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#111b2b] px-4 py-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative shrink-0">
                  <GuestAvatar guest={guest} className="size-10" rounded="full" />
                  <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-[#111b2b] bg-[#22c55e]" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-extrabold text-white">
                    {guest.name}{' '}
                    <span className="text-[#22c55e]">
                      {isTyping ? '· anaandika...' : '· Online'}
                    </span>
                  </p>
                  <p className="text-xs font-bold text-[#00c48c] tabular-nums">
                    Utalipwa {formatTZS(selectedRate.amount)}
                  </p>
                </div>
              </div>

              <div className="shrink-0 rounded-xl border border-[#1cd8d2]/30 bg-[#1cd8d2]/10 px-3 py-1.5 font-mono text-sm font-bold text-[#1cd8d2] tabular-nums">
                {formatTimer(secondsLeft)}
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.length === 0 && !isTyping && (
                <p className="py-8 text-center text-xs text-slate-400">
                  Subiri {guest.name} anaandika ujumbe wa utambulisho...
                </p>
              )}

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'rounded-br-sm bg-[#1cd8d2] font-semibold text-[#071921]'
                        : 'rounded-bl-sm bg-[#1f2e43] text-slate-100'
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                    <p
                      className={`mt-1 text-right text-[10px] leading-none tabular-nums ${
                        msg.sender === 'user'
                          ? 'text-[#071921]/60'
                          : 'text-slate-400'
                      }`}
                    >
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-[#1f2e43] px-4 py-3">
                    <span className="size-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.2s]" />
                    <span className="size-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.1s]" />
                    <span className="size-2 animate-bounce rounded-full bg-slate-400" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {payoutAwarded ? (
              <div className="shrink-0 border-t border-white/10 bg-[#172437] p-5 text-center">
                <p className="text-base font-extrabold text-[#00c48c]">
                  Hongera 🎉
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Umepokea malipo yako ya
                </p>
                <p className="mt-1 text-2xl font-extrabold text-[#00c48c] tabular-nums">
                  {formatTZS(selectedRate.amount)}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                  Kiasi hiki kimeongezeka moja kwa moja kwenye salio lako. Unaweza kubonyeza Toa Pesa muda wowote.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-[#00c48c] px-4 py-3 text-sm font-extrabold text-[#042219] shadow-md transition hover:brightness-105 active:scale-95"
                >
                  Sawa, Endelea
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSendMessage}
                className="flex shrink-0 items-center gap-2 border-t border-white/10 bg-[#111b2b] p-3"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Andika ujumbe..."
                  className="min-h-[44px] flex-1 rounded-full border border-white/10 bg-[#182538] px-4 text-sm text-white placeholder:text-slate-400 focus:border-[#1cd8d2] focus:outline-none"
                />
                <button
                  type="submit"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-[#1cd8d2] text-[#071921] shadow transition hover:brightness-105 active:scale-95"
                  aria-label="Tuma ujumbe"
                >
                  <Send className="size-4" />
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
