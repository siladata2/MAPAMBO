import { useCallback, useEffect, useRef, useState } from 'react';
import {
  formatReceiptDate,
  GUESTS,
  TOAST_PAYOUTS,
  DURATION_RATES,
} from './data/melozenData';
import { VideoAd } from './data/watchAdsData';
import {
  appendNetworkWithdrawalSmsToState,
  IncomingSmsNotification,
  loadMessagesPersistentState,
  MESSAGES_STORAGE_KEY,
  MessagesPersistentState,
  NetworkThreadKey,
} from './data/messagesInboxData';
import { Guest, PayoutToast, WithdrawalTransaction, DurationRate } from './types';
import { AppPath, HomePage, SubpageTopBar } from './components/HomePage';
import { LivePayoutToast } from './components/LivePayoutToast';
import { HeaderSection } from './components/HeaderSection';
import { StatsDashboard } from './components/StatsDashboard';
import { GuestListSection } from './components/GuestListSection';
import { SupportAndReviews } from './components/SupportAndReviews';
import { WatchAdsPage } from './components/WatchAdsPage';
import { FundishaAiPage } from './components/FundishaAiPage';
import { FloatingMessagesWidget } from './components/FloatingMessagesWidget';
import { FloatingCustomerCareButton } from './components/FloatingCustomerCareButton';
import { CustomerCareModal } from './components/modals/CustomerCareModal';
import { WithdrawModal } from './components/modals/WithdrawModal';
import { WithdrawHistoryModal } from './components/modals/WithdrawHistoryModal';
import { ChatFlowModal } from './components/modals/ChatFlowModal';
import { VoiceCallModal } from './components/modals/VoiceCallModal';
import { InstallAppModal } from './components/modals/InstallAppModal';
import { WatchAdModal } from './components/modals/WatchAdModal';
import { playSmsNotificationSound, unlockSmsAudio } from './utils/smsSound';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

type SiteKey = Exclude<AppPath, 'home'>;

interface SiteWallet {
  netProfit: number;
  balance: number;
  history: WithdrawalTransaction[];
}

type WalletsMap = Record<SiteKey, SiteWallet>;

let ACTIVE_START_BALANCE = 4211550;
const pesaConfigDefaults = () => ACTIVE_START_BALANCE;

const STORAGE_KEYS = {
  wallets: 'noxeratech_wallets_v1',
  watchedAds: 'noxeratech_watched_ads_v1',
  alertsMuted: 'noxeratech_alerts_muted_v1',
};

const INITIAL_WALLET = (): SiteWallet => ({
  netProfit: pesaConfigDefaults(),
  balance: pesaConfigDefaults(),
  history: [],
});

function sanitizeWallet(raw: unknown): SiteWallet {
  if (!raw || typeof raw !== 'object') return INITIAL_WALLET();
  const obj = raw as Record<string, unknown>;
  const netProfit =
    typeof obj.netProfit === 'number' &&
    Number.isFinite(obj.netProfit) &&
    obj.netProfit >= 0
      ? obj.netProfit
      : pesaConfigDefaults();
  const balance =
    typeof obj.balance === 'number' &&
    Number.isFinite(obj.balance) &&
    obj.balance >= 0
      ? obj.balance
      : pesaConfigDefaults();
  const history = Array.isArray(obj.history)
    ? (obj.history as WithdrawalTransaction[])
    : [];
  return { netProfit, balance, history };
}

function readWallets(): WalletsMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.wallets);
    if (!raw) {
      return {
        chat: INITIAL_WALLET(),
        ads: INITIAL_WALLET(),
        ai: INITIAL_WALLET(),
      };
    }
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return {
      chat: sanitizeWallet(parsed.chat),
      ads: sanitizeWallet(parsed.ads),
      ai: sanitizeWallet(parsed.ai),
    };
  } catch {
    return {
      chat: INITIAL_WALLET(),
      ads: INITIAL_WALLET(),
      ai: INITIAL_WALLET(),
    };
  }
}

function readStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string')
      : [];
  } catch {
    return [];
  }
}

const SUBPAGE_TITLES: Record<SiteKey, string> = {
  chat: 'Chat Kiswahili',
  ads: 'Tazama Matangazo',
  ai: 'Fundisha AI',
};

export default function App() {
  const [activePath, setActivePath] = useState<AppPath>('home');
  const [wallets, setWallets] = useState<WalletsMap>(() => readWallets());
  const lastAdjustRef = useRef(0);

  // Pesa admin config (server-backed) — inabadilisha salio la mwanzo na amounts za kazi
  useEffect(() => {
    let cancelled = false;
    fetch('/api/pesa-config')
      .then((r) => (r.ok ? r.json() : null))
      .then((cfg) => {
        if (cancelled || !cfg) return;
        const next = {
          startBalance: Number(cfg.startBalance) || 4211550,
          chatPerMinute: Number(cfg.chatPerMinute) || 0,
          videoReward: Number(cfg.videoReward) || 0,
          aiReward: Number(cfg.aiReward) || 0,
          balanceAdjust: Number(cfg.balanceAdjust) || 0,
        };
        setPesa(next);
        ACTIVE_START_BALANCE = next.startBalance;
        try {
          if (!localStorage.getItem(STORAGE_KEYS.wallets)) {
            setWallets({
              chat: INITIAL_WALLET(),
              ads: INITIAL_WALLET(),
              ai: INITIAL_WALLET(),
            });
          } else {
            // Admin alibadilisha salio (balanceAdjust) — tumia tofauti kwa watumiaji wote
            const delta = next.balanceAdjust - lastAdjustRef.current;
            if (delta !== 0) {
              setWallets((w: WalletsMap) => ({
                chat: { ...w.chat, balance: w.chat.balance + delta, netProfit: w.chat.netProfit + delta },
                ads: { ...w.ads, balance: w.ads.balance + delta, netProfit: w.ads.netProfit + delta },
                ai: { ...w.ai, balance: w.ai.balance + delta, netProfit: w.ai.netProfit + delta },
              }));
            }
          }
          lastAdjustRef.current = next.balanceAdjust;
        } catch {
          // ignore
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  const [watchedAdIds, setWatchedAdIds] = useState<string[]>(() =>
    readStringArray(STORAGE_KEYS.watchedAds)
  );
  const [messagesState, setMessagesState] = useState<MessagesPersistentState>(
    () => loadMessagesPersistentState()
  );
  const [messagesInboxOpen, setMessagesInboxOpen] = useState(false);
  const [incomingSmsNotification, setIncomingSmsNotification] =
    useState<IncomingSmsNotification | null>(null);

  const [customerCareOpen, setCustomerCareOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [installOpen, setInstallOpen] = useState(false);
  const [chatGuest, setChatGuest] = useState<Guest | null>(null);
  const [callGuest, setCallGuest] = useState<Guest | null>(null);
  const [selectedAd, setSelectedAd] = useState<VideoAd | null>(null);
  const [pesa, setPesa] = useState({startBalance: 4211550, chatPerMinute: 3500, videoReward: 3000, aiReward: 0, balanceAdjust: 0});

  const [activeToast, setActiveToast] = useState<PayoutToast | null>(null);
  const [alertsMuted, setAlertsMuted] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.alertsMuted) === '1';
    } catch {
      return false;
    }
  });
  const alertsMutedRef = useRef(alertsMuted);
  const alertAudioCtxRef = useRef<AudioContext | null>(null);
  const smsDelayTimersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);
  const messagesStateRef = useRef(messagesState);

  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isAppInstalled, setIsAppInstalled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true
    );
  });

  useEffect(() => {
    alertsMutedRef.current = alertsMuted;
    try {
      localStorage.setItem(STORAGE_KEYS.alertsMuted, alertsMuted ? '1' : '0');
    } catch {
      // Ignore storage quota errors
    }
  }, [alertsMuted]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wallets, JSON.stringify(wallets));
    } catch {
      // Ignore storage quota errors
    }
  }, [wallets]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.watchedAds,
        JSON.stringify(watchedAdIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [watchedAdIds]);

  useEffect(() => {
    messagesStateRef.current = messagesState;
    try {
      localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messagesState));
    } catch {
      // Ignore storage quota errors
    }
  }, [messagesState]);

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const handleInstalled = () => {
      setIsAppInstalled(true);
      setDeferredPrompt(null);
      setInstallOpen(false);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const playToastChime = useCallback(() => {
    if (alertsMutedRef.current || typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      if (!alertAudioCtxRef.current) {
        alertAudioCtxRef.current = new AudioCtx();
      }
      const ctx = alertAudioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }
      if (ctx.state !== 'running') return;

      const now = ctx.currentTime;
      const playNote = (freq: number, startOffset: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + startOffset);
        gain.gain.setValueAtTime(0.001, now + startOffset);
        gain.gain.exponentialRampToValueAtTime(0.08, now + startOffset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + startOffset);
        osc.stop(now + startOffset + duration + 0.02);
      };

      playNote(784, 0, 0.14);
      playNote(1046.5, 0.11, 0.22);
    } catch {
      // Ignore WebAudio autoplay restrictions
    }
  }, []);

  useEffect(() => {
    const unlockAudio = () => {
      unlockSmsAudio();
      if (alertsMutedRef.current || typeof window === 'undefined') return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;
        if (!alertAudioCtxRef.current) {
          alertAudioCtxRef.current = new AudioCtx();
        }
        if (alertAudioCtxRef.current.state === 'suspended') {
          void alertAudioCtxRef.current.resume().catch(() => {});
        }
      } catch {
        // Ignore
      }
    };
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      smsDelayTimersRef.current.forEach((t) => clearTimeout(t));
      smsDelayTimersRef.current = [];
    };
  }, []);

  useEffect(() => {
    let idx = 0;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    const showNext = () => {
      setActiveToast(TOAST_PAYOUTS[idx % TOAST_PAYOUTS.length]);
      playToastChime();
      idx += 1;
      hideTimer = setTimeout(() => {
        setActiveToast(null);
      }, 5000);
    };

    const initialTimer = setTimeout(showNext, 3500);
    const interval = setInterval(showNext, 16000);

    return () => {
      clearTimeout(initialTimer);
      clearTimeout(hideTimer);
      clearInterval(interval);
    };
  }, [playToastChime]);

  const triggerNativeInstall = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setIsAppInstalled(true);
      setDeferredPrompt(null);
      setInstallOpen(false);
      return true;
    }
    return false;
  };

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      const accepted = await triggerNativeInstall();
      if (accepted) return;
    }
    setInstallOpen(true);
  };

  const addEarningsForSite = useCallback((site: SiteKey, amount: number) => {
    setWallets((prev) => ({
      ...prev,
      [site]: {
        ...prev[site],
        netProfit: prev[site].netProfit + amount,
        balance: prev[site].balance + amount,
      },
    }));
  }, []);

  const handleCompleteAdPayout = useCallback(
    (adId: string, amount: number) => {
      setWatchedAdIds((prev) => (prev.includes(adId) ? prev : [...prev, adId]));
      addEarningsForSite('ads', amount);
    },
    [addEarningsForSite]
  );

  const currentSite: SiteKey = activePath === 'home' ? 'chat' : activePath;
  const currentWallet = wallets[currentSite];

  const handleSubmitWithdraw = useCallback(
    (
      amount: number,
      fee: number,
      network: string,
      phone: string,
      recipientName: string,
      refId: string
    ) => {
      const txDate = new Date();
      const total = amount + fee;
      const tx: WithdrawalTransaction = {
        id: refId,
        amount,
        fee,
        total,
        date: formatReceiptDate(txDate),
        status: 'Completed',
        phone,
        network,
        recipientName,
      };
      setWallets((prev) => ({
        ...prev,
        [currentSite]: {
          ...prev[currentSite],
          balance: Math.max(0, prev[currentSite].balance - total),
          history: [tx, ...prev[currentSite].history],
        },
      }));

      const delayTimer = setTimeout(() => {
        const { nextState, notification } = appendNetworkWithdrawalSmsToState(
          messagesStateRef.current,
          amount,
          network,
          new Date()
        );
        messagesStateRef.current = nextState;
        setMessagesState(nextState);
        setIncomingSmsNotification(notification);
        const hideNotifTimer = setTimeout(() => {
          setIncomingSmsNotification((curr) =>
            curr && curr.id === notification.id ? null : curr
          );
        }, 7000);
        smsDelayTimersRef.current.push(hideNotifTimer);
        void playSmsNotificationSound();
      }, 5000);
      smsDelayTimersRef.current.push(delayTimer);
    },
    [currentSite]
  );

  const handleClearThreadUnread = useCallback((threadKey: NetworkThreadKey) => {
    setMessagesState((prev) => {
      const target = prev.threads[threadKey];
      if (!target || target.unreadCount === 0) return prev;
      return {
        ...prev,
        threads: {
          ...prev.threads,
          [threadKey]: {
            ...target,
            unreadCount: 0,
          },
        },
      };
    });
  }, []);

  const handleClearThreadNewMarkers = useCallback((threadKey: NetworkThreadKey) => {
    setMessagesState((prev) => {
      const target = prev.threads[threadKey];
      if (!target) return prev;
      const hasMarkers = target.appendedDays.some((d) =>
        d.entries.some((e) => e.isNewUnread)
      );
      if (!hasMarkers) return prev;
      return {
        ...prev,
        threads: {
          ...prev.threads,
          [threadKey]: {
            ...target,
            appendedDays: target.appendedDays.map((d) => ({
              ...d,
              entries: d.entries.map((e) => ({ ...e, isNewUnread: false })),
            })),
          },
        },
      };
    });
  }, []);

  const chatRatesOverride: DurationRate[] =
    pesa.chatPerMinute > 0
      ? DURATION_RATES.map((r) => ({
          ...r,
          amount: Math.max(500, Math.round((r.seconds / 60) * pesa.chatPerMinute)),
        }))
      : DURATION_RATES;

  const handleNavigatePath = (path: AppPath) => {
    setActivePath(path);
    window.scrollTo(0, 0);
  };

  return (
    <div className="app-bg min-h-screen">
      {activePath !== 'home' && activePath !== 'ai' && (
        <LivePayoutToast
          toast={activeToast}
          isMuted={alertsMuted}
          onToggleMute={() => {
            setAlertsMuted((prev) => {
              const next = !prev;
              alertsMutedRef.current = next;
              if (next && alertAudioCtxRef.current?.state === 'running') {
                void alertAudioCtxRef.current.suspend().catch(() => {});
              }
              return next;
            });
          }}
          onDismiss={() => setActiveToast(null)}
        />
      )}

      {activePath === 'home' && (
        <HomePage
          onSelectPath={(path) => handleNavigatePath(path)}
          onOpenCustomerCare={() => setCustomerCareOpen(true)}
        />
      )}

      {activePath !== 'home' && (
        <SubpageTopBar
          title={SUBPAGE_TITLES[activePath]}
          onBackHome={() => handleNavigatePath('home')}
          onOpenCustomerCare={() => setCustomerCareOpen(true)}
        />
      )}

      {activePath === 'chat' && (
        <div className="pb-20">
          <HeaderSection
            onlineCount={30}
            onInstallClick={handleInstallClick}
            onOpenCustomerCare={() => setCustomerCareOpen(true)}
          />

          <main>
            <StatsDashboard
              netProfit={wallets.chat.netProfit}
              balance={wallets.chat.balance}
              onOpenWithdraw={() => setWithdrawOpen(true)}
              onOpenHistory={() => setHistoryOpen(true)}
            />

            <GuestListSection
              guests={GUESTS}
              onStartChat={(guest) => setChatGuest(guest)}
              onStartCall={(guest) => setCallGuest(guest)}
            />

            <SupportAndReviews />
          </main>
        </div>
      )}

      {activePath === 'ads' && (
        <div className="pb-20">
          <HeaderSection
            onlineCount={0}
            statusBadgeText="Matangazo ya Video Yapo Hewani"
            onInstallClick={handleInstallClick}
            onOpenCustomerCare={() => setCustomerCareOpen(true)}
          />

          <WatchAdsPage
            rewardOverride={pesa.videoReward}
            netProfit={wallets.ads.netProfit}
            balance={wallets.ads.balance}
            watchedAdIds={watchedAdIds}
            onOpenWithdraw={() => setWithdrawOpen(true)}
            onOpenHistory={() => setHistoryOpen(true)}
            onSelectAd={(ad) => setSelectedAd(ad)}
          />
        </div>
      )}

      {activePath === 'ai' && (
        <FundishaAiPage
          rewardOverride={pesa.aiReward}
          balance={wallets.ai.balance}
          onEarn={(amount) => addEarningsForSite('ai', amount)}
          onOpenWithdraw={() => setWithdrawOpen(true)}
          onOpenHistory={() => setHistoryOpen(true)}
        />
      )}

      {activePath !== 'home' && !messagesInboxOpen && (
        <FloatingCustomerCareButton onClick={() => setCustomerCareOpen(true)} />
      )}

      <FloatingMessagesWidget
        messagesState={messagesState}
        inboxOpen={messagesInboxOpen}
        incomingNotification={incomingSmsNotification}
        onDismissNotification={() => setIncomingSmsNotification(null)}
        onOpenInbox={() => {
          setIncomingSmsNotification(null);
          setMessagesInboxOpen(true);
        }}
        onCloseInbox={() => setMessagesInboxOpen(false)}
        onClearThreadUnread={handleClearThreadUnread}
        onClearThreadNewMarkers={handleClearThreadNewMarkers}
      />

      <CustomerCareModal
        open={customerCareOpen}
        onClose={() => setCustomerCareOpen(false)}
      />

      <WithdrawModal
        open={withdrawOpen}
        balance={currentWallet.balance}
        onClose={() => setWithdrawOpen(false)}
        onSubmitWithdraw={handleSubmitWithdraw}
      />

      <WithdrawHistoryModal
        open={historyOpen}
        transactions={currentWallet.history}
        onClose={() => setHistoryOpen(false)}
      />

      <ChatFlowModal
        guest={chatGuest}
        rates={chatRatesOverride}
        onClose={() => setChatGuest(null)}
        onCompletePayout={(amount) => addEarningsForSite('chat', amount)}
      />

      <VoiceCallModal
        guest={callGuest}
        onClose={() => setCallGuest(null)}
      />

      <WatchAdModal
        ad={selectedAd}
        rewardOverride={pesa.videoReward}
        onClose={() => setSelectedAd(null)}
        onCompletePayout={handleCompleteAdPayout}
      />

      <InstallAppModal
        open={installOpen}
        canPromptInstall={Boolean(deferredPrompt)}
        isInstalled={isAppInstalled}
        onTriggerNativeInstall={() => {
          void triggerNativeInstall();
        }}
        onClose={() => setInstallOpen(false)}
      />
    </div>
  );
}
