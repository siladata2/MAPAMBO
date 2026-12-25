import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Pause,
  Play,
  Square,
  X,
} from 'lucide-react';
import { VideoAd } from '../../data/watchAdsData';
import { formatTZS } from '../../data/melozenData';

interface WatchAdModalProps {
  ad: VideoAd | null;
  rewardOverride?: number;
  onClose: () => void;
  onCompletePayout: (adId: string, amount: number) => void;
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  getPlayerState: () => number;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement | string,
        config: {
          videoId: string;
          width?: string | number;
          height?: string | number;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (e: { target: YTPlayerInstance }) => void;
            onStateChange?: (e: { data: number; target: YTPlayerInstance }) => void;
          };
        }
      ) => YTPlayerInstance;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<void> | null = null;

function loadYouTubeIframeApi(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.YT?.Player) return Promise.resolve();
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<void>((resolve) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      resolve();
    };

    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

export function WatchAdModal({
  ad,
  rewardOverride = 0,
  onClose,
  onCompletePayout,
}: WatchAdModalProps) {
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [completed, setCompleted] = useState(false);

  const playerWrapperRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    if (!ad) return;
    completedRef.current = false;
    setSecondsLeft(ad.durationSeconds);
    setIsVideoPlaying(false);
    setCompleted(false);
  }, [ad]);

  useEffect(() => {
    if (!ad || completed) return;

    let cancelled = false;
    const wrapper = playerWrapperRef.current;

    void loadYouTubeIframeApi().then(() => {
      if (cancelled || !wrapper || !window.YT?.Player) return;

      wrapper.innerHTML = '';
      const mountNode = document.createElement('div');
      mountNode.className = 'size-full';
      wrapper.appendChild(mountNode);

      const player = new window.YT.Player(mountNode, {
        videoId: ad.youtubeId,
        width: '100%',
        height: '100%',
        playerVars: {
          autoplay: 1,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          loop: 1,
          playlist: ad.youtubeId,
          enablejsapi: 1,
        },
        events: {
          onReady: (e) => {
            if (cancelled) return;
            try {
              e.target.playVideo();
              if (e.target.getPlayerState() === 1) {
                setIsVideoPlaying(true);
              }
            } catch {
              // Ignore autoplay block until user taps play
            }
          },
          onStateChange: (e) => {
            if (cancelled) return;
            // YT.PlayerState: 1 = PLAYING, 2 = PAUSED, 0 = ENDED, 3 = BUFFERING, -1 = UNSTARTED
            setIsVideoPlaying(e.data === 1);
          },
        },
      });

      playerRef.current = player;
    });

    const handleYoutubePostMessage = (event: MessageEvent) => {
      if (!String(event.origin).includes('youtube.com')) return;
      try {
        const data =
          typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (data?.event === 'infoDelivery' && typeof data?.info?.playerState === 'number') {
          setIsVideoPlaying(data.info.playerState === 1);
        }
      } catch {
        // Ignore unrelated postMessage payloads
      }
    };

    window.addEventListener('message', handleYoutubePostMessage);

    return () => {
      cancelled = true;
      window.removeEventListener('message', handleYoutubePostMessage);
      try {
        playerRef.current?.destroy();
      } catch {
        // Ignore cleanup errors
      }
      playerRef.current = null;
      if (wrapper) {
        wrapper.innerHTML = '';
      }
    };
  }, [ad, completed]);

  useEffect(() => {
    if (!ad || completed) return;

    if (secondsLeft <= 0) {
      if (!completedRef.current) {
        completedRef.current = true;
        setCompleted(true);
        setIsVideoPlaying(false);
        try {
          playerRef.current?.stopVideo();
          playerRef.current?.pauseVideo();
        } catch {
          // Ignore stop errors
        }
        onCompletePayout(ad.id, rewardOverride > 0 ? rewardOverride : ad.reward);
      }
      return;
    }

    if (!isVideoPlaying) {
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [ad, secondsLeft, completed, isVideoPlaying, onCompletePayout]);

  if (!ad) return null;

  const handleTogglePlayPause = () => {
    const player = playerRef.current;
    if (!player) return;
    try {
      if (isVideoPlaying) {
        player.pauseVideo();
        setIsVideoPlaying(false);
      } else {
        player.playVideo();
      }
    } catch {
      // Ignore YT state errors
    }
  };

  const progress = Math.min(
    100,
    Math.round(
      ((ad.durationSeconds - secondsLeft) / Math.max(1, ad.durationSeconds)) *
        100
    )
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="watch-ad-modal-title"
    >
      <div className="modal-enter flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#152132] shadow-2xl">
        <div className="flex shrink-0 items-center justify-between bg-[#00c48c] px-5 py-3.5 text-[#042219]">
          <div className="flex items-center gap-2 min-w-0">
            <Play className="size-4 shrink-0 fill-current" aria-hidden="true" />
            <h3
              id="watch-ad-modal-title"
              className="truncate text-sm sm:text-base font-extrabold"
            >
              {ad.sponsor}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-black/10 transition"
            aria-label="Funga"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-5">
          {!completed ? (
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black aspect-video shadow-lg">
              <div ref={playerWrapperRef} className="size-full" />
            </div>
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center rounded-2xl border border-[#00c48c]/40 bg-gradient-to-br from-[#0a1d2e] via-[#0e2a3a] to-[#062121] p-6 text-center shadow-inner">
              <div className="grid size-14 place-items-center rounded-full bg-[#00c48c]/20 text-[#00c48c]">
                <Square className="size-6 fill-current" />
              </div>
              <p className="mt-3 text-base font-extrabold text-white">
                Video Imesimama — Muda Umeisha
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-300">
                Umemaliza kutazama tangazo la {ad.sponsor}. Chagua video nyingine ili kuendelea kutazama na kulipwa.
              </p>
            </div>
          )}

          <div className="mt-4 rounded-2xl border border-white/10 bg-[#0e1829] p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-extrabold text-white">{ad.title}</p>
              <span className="shrink-0 rounded-full bg-[#00c48c]/15 px-3 py-1 text-xs font-extrabold text-[#00c48c] tabular-nums">
                +{formatTZS(rewardOverride > 0 ? rewardOverride : ad.reward)}
              </span>
            </div>

            {!completed ? (
              <div className="mt-3 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className={`inline-flex items-center gap-1.5 font-semibold ${
                      isVideoPlaying ? 'text-[#1cd8d2]' : 'text-[#f4b740]'
                    }`}
                  >
                    <Clock className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {isVideoPlaying
                        ? 'Video inacheza — Muda unahesabu...'
                        : 'Video imesimamishwa — Bonyeza Play kuendelea kuhesabu muda'}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono font-bold text-white tabular-nums">
                    {secondsLeft}s
                  </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isVideoPlaying
                        ? 'bg-gradient-to-r from-[#1cd8d2] to-[#00c48c]'
                        : 'bg-[#f4b740]'
                    }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <button
                  type="button"
                  onClick={handleTogglePlayPause}
                  className={`flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-extrabold transition active:scale-95 ${
                    isVideoPlaying
                      ? 'border-white/15 bg-[#182538] text-slate-200 hover:bg-[#1e2f47]'
                      : 'border-[#00c48c]/50 bg-[#00c48c]/20 text-[#6ef7c8] hover:bg-[#00c48c]/30'
                  }`}
                >
                  {isVideoPlaying ? (
                    <>
                      <Pause className="size-4" aria-hidden="true" />
                      <span>Pozi Video (Muda utasimama pia)</span>
                    </>
                  ) : (
                    <>
                      <Play className="size-4 fill-current" aria-hidden="true" />
                      <span>Cheza Video (Endelea kuhesabu muda)</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="mt-4 border-t border-white/10 pt-4 text-center">
                <div className="mx-auto grid size-11 place-items-center rounded-full bg-[#00c48c]/20 text-[#00c48c]">
                  <CheckCircle2 className="size-6" />
                </div>
                <p className="mt-2 text-base font-extrabold text-[#00c48c]">
                  Hongera 🎉
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Umepokea malipo yako ya kutazama tangazo:
                </p>
                <p className="mt-1 text-2xl font-extrabold text-[#00c48c] tabular-nums">
                  {formatTZS(ad.reward)}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Kiasi hiki kimeongezeka moja kwa moja kwenye salio lako. Unaweza kubonyeza Toa Pesa muda wowote.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-[#00c48c] px-4 py-3 text-sm font-extrabold text-[#042219] shadow-md transition hover:brightness-105 active:scale-95"
                >
                  Endelea Kutazama Video Nyingine
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
