import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  Plus,
  Search,
  SlidersHorizontal,
  User,
  X,
} from 'lucide-react';
import {
  BASE_INBOX_ROWS,
  BASE_THREAD_MESSAGES,
  getTotalUnreadMessagesCount,
  InboxRowItem,
  IncomingSmsNotification,
  MESSAGE_BUBBLE_BADGE_SVG,
  MessagesPersistentState,
  NetworkThreadKey,
  ThreadDayGroup,
} from '../data/messagesInboxData';

interface FloatingMessagesWidgetProps {
  messagesState: MessagesPersistentState;
  inboxOpen: boolean;
  incomingNotification: IncomingSmsNotification | null;
  onDismissNotification: () => void;
  onOpenInbox: () => void;
  onCloseInbox: () => void;
  onClearThreadUnread: (threadKey: NetworkThreadKey) => void;
  onClearThreadNewMarkers: (threadKey: NetworkThreadKey) => void;
}

export function FloatingMessagesWidget({
  messagesState,
  inboxOpen,
  incomingNotification,
  onDismissNotification,
  onOpenInbox,
  onCloseInbox,
  onClearThreadUnread,
  onClearThreadNewMarkers,
}: FloatingMessagesWidgetProps) {
  const fabRef = useRef<HTMLButtonElement | null>(null);
  const threadScrollRef = useRef<HTMLDivElement | null>(null);
  const inboxListRef = useRef<HTMLDivElement | null>(null);

  const [pos, setPos] = useState<{ left: number; top: number }>(() => ({
    left: 16,
    top: typeof window !== 'undefined' ? Math.min(235, window.innerHeight - 150) : 235,
  }));
  const [isDragging, setIsDragging] = useState(false);
  const [showLearnMoreNote, setShowLearnMoreNote] = useState(false);

  const dragStateRef = useRef<{
    isPointerDown: boolean;
    hasDragged: boolean;
    startX: number;
    startY: number;
    initialLeft: number;
    initialTop: number;
  }>({
    isPointerDown: false,
    hasDragged: false,
    startX: 0,
    startY: 0,
    initialLeft: 16,
    initialTop: 235,
  });

  const [activeThread, setActiveThread] = useState<InboxRowItem | null>(null);
  const suppressNextClickRef = useRef(false);
  const inboxOpenedAtRef = useRef(0);

  const totalUnreadCount = useMemo(
    () => getTotalUnreadMessagesCount(messagesState),
    [messagesState]
  );

  const clampPosition = (left: number, top: number) => {
    const size = fabRef.current?.offsetWidth || 58;
    const margin = 8;
    const maxLeft = Math.max(margin, window.innerWidth - size - margin);
    const maxTop = Math.max(60, window.innerHeight - size - 84);
    return {
      left: Math.min(Math.max(margin, left), maxLeft),
      top: Math.min(Math.max(60, top), maxTop),
    };
  };

  useEffect(() => {
    const handleResize = () => {
      setPos((prev) => clampPosition(prev.left, prev.top));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Always start on the Messages Inbox homepage whenever inboxOpen toggles
  useEffect(() => {
    setActiveThread(null);
    setShowLearnMoreNote(false);
    if (inboxOpen) {
      inboxOpenedAtRef.current = Date.now();
      if (inboxListRef.current) {
        inboxListRef.current.scrollTop = 0;
      }
    }
  }, [inboxOpen]);

  useEffect(() => {
    setShowLearnMoreNote(false);
    if (activeThread && threadScrollRef.current) {
      threadScrollRef.current.scrollTop = threadScrollRef.current.scrollHeight;
    }
  }, [activeThread, messagesState.threads]);

  const inboxItems = useMemo(() => {
    const mapped = BASE_INBOX_ROWS.map((row, index) => {
      if (row.networkThreadKey) {
        const threadState = messagesState.threads[row.networkThreadKey];
        return {
          ...row,
          date: threadState.latestPreview ? threadState.latestPreview.date : row.date,
          text: threadState.latestPreview ? threadState.latestPreview.text : row.text,
          unreadCount: threadState.unreadCount,
          sortTimestamp: threadState.latestPreview?.timestamp ?? 0,
          baseIndex: index,
        };
      }
      return {
        ...row,
        unreadCount: 0,
        sortTimestamp: 0,
        baseIndex: index,
      };
    });

    return mapped.sort((a, b) => {
      if (a.sortTimestamp !== b.sortTimestamp) {
        return b.sortTimestamp - a.sortTimestamp;
      }
      return a.baseIndex - b.baseIndex;
    });
  }, [messagesState.threads]);

  const activeThreadGroups = useMemo<ThreadDayGroup[]>(() => {
    const key = activeThread?.networkThreadKey;
    if (!key) return [];
    const baseGroups = BASE_THREAD_MESSAGES[key] || [];
    const appendedGroups = messagesState.threads[key]?.appendedDays || [];

    const combined: ThreadDayGroup[] = baseGroups.map((g) => ({
      ...g,
      entries: g.entries.map((entry) => ({ ...entry })),
    }));

    for (const dayGroup of appendedGroups) {
      const existing = combined.find((g) => g.label === dayGroup.label);
      if (existing) {
        existing.entries = existing.entries.concat(dayGroup.entries);
      } else {
        combined.push({
          type: 'day',
          label: dayGroup.label,
          entries: [...dayGroup.entries],
        });
      }
    }
    return combined;
  }, [activeThread?.networkThreadKey, messagesState.threads]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    dragStateRef.current = {
      isPointerDown: true,
      hasDragged: false,
      startX: e.clientX,
      startY: e.clientY,
      initialLeft: rect.left,
      initialTop: rect.top,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const ds = dragStateRef.current;
    if (!ds.isPointerDown) return;
    const dx = e.clientX - ds.startX;
    const dy = e.clientY - ds.startY;
    if (Math.hypot(dx, dy) > 6) {
      ds.hasDragged = true;
    }
    if (ds.hasDragged) {
      setPos(clampPosition(ds.initialLeft + dx, ds.initialTop + dy));
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLButtonElement>) => {
    const ds = dragStateRef.current;
    if (!ds.isPointerDown) return;
    ds.isPointerDown = false;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (ds.hasDragged) {
      suppressNextClickRef.current = true;
      const rect = e.currentTarget.getBoundingClientRect();
      const midX = window.innerWidth / 2;
      const targetLeft =
        rect.left + rect.width / 2 < midX
          ? 10
          : Math.max(10, window.innerWidth - rect.width - 10);
      setPos(clampPosition(targetLeft, rect.top));
    }
  };

  const handleFabClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false;
      return;
    }
    inboxOpenedAtRef.current = Date.now();
    setActiveThread(null);
    onOpenInbox();
  };

  const handleOpenThread = (item: InboxRowItem) => {
    if (Date.now() - inboxOpenedAtRef.current < 450) {
      return;
    }
    if (item.networkThreadKey) {
      onClearThreadUnread(item.networkThreadKey);
    }
    setActiveThread(item);
  };

  const handleBackToInbox = () => {
    if (activeThread?.networkThreadKey) {
      onClearThreadNewMarkers(activeThread.networkThreadKey);
    }
    setActiveThread(null);
  };

  const handleCloseAll = () => {
    if (activeThread?.networkThreadKey) {
      onClearThreadNewMarkers(activeThread.networkThreadKey);
    }
    setActiveThread(null);
    onCloseInbox();
  };

  const isNonReplyableThread = Boolean(activeThread?.isNonReplyable);

  return (
    <>
      {/* Incoming SMS Push Notification Banner */}
      {incomingNotification && !inboxOpen && (
        <div className="fixed inset-x-0 top-3 z-[70] mx-auto w-[94%] max-w-md px-1">
          <div className="flex items-start gap-3 rounded-2xl border border-white/15 bg-[#121824]/95 p-3.5 text-left shadow-[0_14px_34px_rgba(0,0,0,0.65)] backdrop-blur-md">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                inboxOpenedAtRef.current = Date.now();
                onDismissNotification();
                setActiveThread(null);
                onOpenInbox();
              }}
              className="flex min-w-0 flex-1 items-start gap-3 text-left"
            >
              <img
                src={MESSAGE_BUBBLE_BADGE_SVG}
                alt="Messages"
                className="mt-0.5 size-10 shrink-0 rounded-xl object-contain"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span className="truncate font-semibold text-[#38bdf8]">
                    Messages • {incomingNotification.carrierTag}
                  </span>
                  <span className="shrink-0 text-slate-400">Sasa hivi</span>
                </div>
                <p className="mt-0.5 truncate text-sm font-extrabold text-white">
                  {incomingNotification.sender}
                </p>
                <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-slate-300">
                  {incomingNotification.text}
                </p>
              </div>
            </button>
            <button
              type="button"
              onClick={onDismissNotification}
              aria-label="Funga arifa ya ujumbe"
              className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-white/10 text-slate-300 transition hover:bg-white/20 hover:text-white"
            >
              <X className="size-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Draggable Floating Message Icon */}
      <button
        ref={fabRef}
        type="button"
        onClick={handleFabClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        title="Buruta kuhamisha au gusa kufungua ujumbe"
        aria-label="Fungua Ujumbe wa Miamala"
        style={{ left: `${pos.left}px`, top: `${pos.top}px`, touchAction: 'none' }}
        className={`fixed z-40 size-[58px] select-none border-none bg-transparent p-0 drop-shadow-[0_8px_18px_rgba(2,132,199,0.4)] transition-transform ${
          isDragging ? 'scale-110 cursor-grabbing transition-none' : 'cursor-grab'
        }`}
      >
        <img
          src={MESSAGE_BUBBLE_BADGE_SVG}
          alt="Messages"
          className="pointer-events-none block size-full rounded-[15px] object-contain"
        />
        {totalUnreadCount > 0 && (
          <span className="pointer-events-none absolute -right-[5px] -top-[5px] inline-block h-[22px] min-w-[22px] rounded-full border-2 border-white bg-[#ef4444] px-[6px] text-center text-[11.5px] font-black leading-[18px] text-white shadow-[0_4px_10px_rgba(239,68,68,0.45)]">
            {totalUnreadCount}
          </span>
        )}
      </button>

      {/* Fullscreen Messages Inbox & Network Thread Modal */}
      {inboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-stretch justify-stretch bg-[#0b0d12]"
          role="dialog"
          aria-modal="true"
          aria-label="Messages Inbox"
        >
          <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-[#0b0d12] text-slate-50">
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#0b0d12] px-4 pb-2.5 pt-3.5">
              <div className="text-xl font-bold text-white">Messages</div>
              <div className="flex items-center gap-3.5 text-slate-200">
                <SlidersHorizontal className="size-4 opacity-80" aria-hidden="true" />
                <Search className="size-4 opacity-80" aria-hidden="true" />
                <button
                  type="button"
                  onClick={handleCloseAll}
                  title="Funga"
                  aria-label="Funga Messages"
                  className="inline-flex size-[34px] items-center justify-center rounded-full bg-white/12 text-white transition hover:bg-white/20"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-[18px] border-b border-white/5 px-4 pb-3 pt-2 text-[13px] font-bold text-slate-400">
              <span className="border-b-2 border-white pb-1 text-white">Inbox</span>
              <span>Personal</span>
              <span>Sà</span>
              <span>
                <Plus className="size-3.5" aria-hidden="true" />
              </span>
            </div>

            <div
              ref={inboxListRef}
              className="flex flex-1 flex-col gap-2 overflow-y-auto px-3 pb-6 pt-2.5"
            >
              {inboxItems.map((item) => {
                const hasUnread = item.unreadCount > 0;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleOpenThread(item)}
                    className={`flex items-start gap-3 rounded-2xl border px-3.5 py-3 text-left transition active:bg-[#222733] ${
                      hasUnread
                        ? 'border-red-500/55 bg-[#1d1924]'
                        : 'border-white/5 bg-[#171a21] hover:bg-[#1d212b]'
                    }`}
                  >
                    <div className="mt-0.5 flex size-[42px] shrink-0 items-center justify-center rounded-full bg-[#374151] text-gray-200">
                      <User className="size-[18px]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="mb-[3px] flex items-center justify-between gap-2">
                        <span className="truncate text-[14.5px] font-bold text-gray-50">
                          {item.sender}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1.5">
                          <span className="whitespace-nowrap text-[11px] text-gray-400">
                            {item.date}
                          </span>
                          {hasUnread && (
                            <span className="h-[19px] min-w-[19px] rounded-full bg-[#ef4444] px-[5px] text-center text-[10.5px] font-black leading-[19px] text-white">
                              {item.unreadCount}
                            </span>
                          )}
                        </span>
                      </div>
                      <div className="line-clamp-2 text-[12.5px] leading-[1.38] text-slate-300">
                        {item.text}
                      </div>
                      {item.status === 'Draft' && (
                        <span className="mt-[3px] inline-block text-[11px] font-bold text-amber-400">
                          Draft
                        </span>
                      )}
                      {item.status === 'Failed' && (
                        <span className="mt-[3px] inline-block text-[11px] font-bold text-red-400">
                          Failed
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Conversation Reader Overlay */}
            {activeThread && (
              <div className="absolute inset-0 z-20 flex flex-col bg-[#0b0e14]">
                <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#0b0e14] px-4 py-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <button
                      type="button"
                      onClick={handleBackToInbox}
                      title="Rudi kwenye Inbox"
                      aria-label="Rudi kwenye Inbox"
                      className="inline-flex size-8 items-center justify-center rounded-full text-white transition hover:bg-white/10"
                    >
                      <ChevronLeft className="size-5" />
                    </button>
                    <div className="inline-flex size-[34px] shrink-0 items-center justify-center rounded-full bg-zinc-700 text-zinc-200">
                      <User className="size-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-base font-bold text-white">
                        {activeThread.sender}
                      </div>
                      {!activeThread.networkThreadKey && (
                        <div className="text-[11px] font-medium text-zinc-400">
                          {activeThread.status
                            ? `${activeThread.date} • ${activeThread.status}`
                            : activeThread.date}
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCloseAll}
                    title="Funga"
                    aria-label="Funga Messages"
                    className="inline-flex size-[34px] items-center justify-center rounded-full bg-white/12 text-white transition hover:bg-white/20"
                  >
                    <X className="size-4" />
                  </button>
                </div>

                <div
                  ref={threadScrollRef}
                  className="flex flex-1 flex-col gap-2.5 overflow-y-auto px-3.5 pb-4 pt-3"
                >
                  {activeThread.networkThreadKey ? (
                    activeThreadGroups.map((group, groupIdx) => {
                      const isLastGroup = groupIdx === activeThreadGroups.length - 1;
                      return (
                        <div key={group.label} className="flex flex-col gap-2.5">
                          <div className="mb-0.5 mt-1.5 text-center text-[11.5px] font-medium text-zinc-400">
                            {group.label}
                          </div>
                          {group.entries.map((entry, idx) => {
                            const isVeryLastMessage =
                              isLastGroup && idx === group.entries.length - 1;
                            return (
                              <div
                                key={`${group.label}-${idx}`}
                                className="flex flex-col gap-1.5"
                              >
                                {entry.isNewUnread && (
                                  <div className="my-1 flex items-center gap-2.5">
                                    <span className="h-px flex-1 bg-[#7ea4e0]/65" />
                                    <span className="text-[11px] font-medium text-[#cbd5e1]">
                                      Unread
                                    </span>
                                    <span className="h-px flex-1 bg-[#7ea4e0]/65" />
                                  </div>
                                )}
                                <div className="flex items-end justify-between gap-2">
                                  <div className="max-w-[84%]">
                                    <div className="whitespace-pre-line break-words rounded-2xl bg-[#4e174a] px-3.5 py-2.5 text-[13.5px] leading-[1.42] text-zinc-100 shadow-sm">
                                      {entry.text}
                                    </div>
                                    {isVeryLastMessage && activeThread.carrierTag && (
                                      <div className="mt-1 pl-1.5 text-[11px] font-medium text-[#38bdf8]">
                                        • {activeThread.carrierTag}
                                      </div>
                                    )}
                                  </div>
                                  <span className="shrink-0 whitespace-nowrap pb-1 text-[10.5px] text-zinc-400">
                                    {entry.time}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      );
                    })
                  ) : (
                    <>
                      <div className="flex items-end justify-between gap-2">
                        <div className="max-w-[85%]">
                          <div className="whitespace-pre-line break-words rounded-2xl bg-[#4e174a] px-4 py-3.5 text-sm leading-relaxed text-slate-50">
                            {activeThread.text}
                          </div>
                          {activeThread.carrierTag && (
                            <div className="mt-1 pl-1.5 text-[11px] font-medium text-[#38bdf8]">
                              • {activeThread.carrierTag}
                            </div>
                          )}
                        </div>
                        <span className="shrink-0 whitespace-nowrap pb-0.5 text-[10.5px] text-zinc-400">
                          {activeThread.date}
                        </span>
                      </div>
                      {!isNonReplyableThread && (
                        <div className="text-[11.5px] text-slate-400">
                          Ujumbe umehifadhiwa ndani ya Messages ya mfumo.
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Carrier Non-Replyable Footer */}
                {isNonReplyableThread && (
                  <div className="shrink-0 px-2.5 pb-3 pt-1">
                    <div className="rounded-2xl bg-[#181c24] px-4 py-3.5 text-left text-[13px] leading-snug text-slate-300">
                      <span>Sender can&apos;t accept replies. Contact them directly. </span>
                      <button
                        type="button"
                        onClick={() => setShowLearnMoreNote((v) => !v)}
                        className="font-medium text-[#8ab4f8] underline underline-offset-2 hover:text-[#aecbfa]"
                      >
                        Learn more
                      </button>
                      {showLearnMoreNote && (
                        <p className="mt-2 text-[11.5px] text-slate-400">
                          Hii ni namba ya huduma ya mtandao/miamala ya moja kwa moja ambayo haipokei majibu ya SMS.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
