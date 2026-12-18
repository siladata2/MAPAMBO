import { useEffect, useRef, useState } from 'react';
import { Headphones } from 'lucide-react';

interface FloatingCustomerCareButtonProps {
  onClick: () => void;
}

export function FloatingCustomerCareButton({
  onClick,
}: FloatingCustomerCareButtonProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const suppressNextClickRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);
  const [pos, setPos] = useState<{ left: number; top: number }>(() => {
    if (typeof window === 'undefined') {
      return { left: 180, top: 620 };
    }
    return {
      left: Math.max(12, window.innerWidth - 196),
      top: Math.max(80, window.innerHeight - 76),
    };
  });

  const dragRef = useRef({
    isPointerDown: false,
    hasDragged: false,
    startX: 0,
    startY: 0,
    initialLeft: 0,
    initialTop: 0,
  });

  const clampPos = (left: number, top: number) => {
    const width = btnRef.current?.offsetWidth || 180;
    const height = btnRef.current?.offsetHeight || 46;
    const margin = 10;
    const maxLeft = Math.max(margin, window.innerWidth - width - margin);
    const maxTop = Math.max(64, window.innerHeight - height - 12);
    return {
      left: Math.min(Math.max(margin, left), maxLeft),
      top: Math.min(Math.max(64, top), maxTop),
    };
  };

  useEffect(() => {
    const handleResize = () => {
      setPos((prev) => clampPos(prev.left, prev.top));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    dragRef.current = {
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
    const dr = dragRef.current;
    if (!dr.isPointerDown) return;
    const dx = e.clientX - dr.startX;
    const dy = e.clientY - dr.startY;
    if (Math.hypot(dx, dy) > 6) {
      dr.hasDragged = true;
    }
    if (dr.hasDragged) {
      setPos(clampPos(dr.initialLeft + dx, dr.initialTop + dy));
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLButtonElement>) => {
    const dr = dragRef.current;
    if (!dr.isPointerDown) return;
    dr.isPointerDown = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (dr.hasDragged) {
      suppressNextClickRef.current = true;
      const rect = e.currentTarget.getBoundingClientRect();
      setPos(clampPos(rect.left, rect.top));
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false;
      return;
    }
    onClick();
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      title="Huduma kwa Wateja"
      aria-label="Huduma kwa Wateja"
      style={{ left: `${pos.left}px`, top: `${pos.top}px`, touchAction: 'none' }}
      className={`fixed z-40 inline-flex items-center gap-2 rounded-full border border-[#45dccb]/75 bg-gradient-to-r from-[#055b5b] to-[#043e4c] px-4 py-2.5 text-xs font-extrabold text-white shadow-[0_10px_24px_rgba(4,62,76,0.55)] backdrop-blur-md transition-transform ${
        isDragging ? 'scale-105 cursor-grabbing transition-none' : 'cursor-pointer hover:brightness-110 active:scale-95'
      }`}
    >
      <span className="relative flex size-2.5 shrink-0">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#00c48c] opacity-75" />
        <span className="relative inline-flex size-2.5 rounded-full bg-[#00c48c]" />
      </span>
      <Headphones className="size-4 shrink-0 text-[#45dccb]" aria-hidden="true" />
      <span className="whitespace-nowrap">Huduma kwa Wateja</span>
    </button>
  );
}
