/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Eraser,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  STICKER_STAMPS,
  StickerIllustration,
  type StickerStampId,
} from './GuestbookStickers';

type CardStyleId = 'cream' | 'mint-wave' | 'candle-stamp' | 'capybara-washi';

const CARD_STYLES: CardStyleId[] = [
  'cream',
  'mint-wave',
  'candle-stamp',
  'capybara-washi',
];

type StampSelection =
  | { kind: 'preset'; id: StickerStampId | string }
  | { kind: 'drawing'; dataUrl: string };

interface GuestbookEntry {
  id: string;
  name: string;
  url?: string;
  message: string;
  styleId: string;
  stamp: StampSelection;
  doodleDataUrl?: string;
  dateLabel: string;
  shortDate: string;
}

const STORAGE_KEY = 'phenomenalpablo_guestbook_v2';

const PEN_COLORS = [
  { label: 'Black', value: '#000000' },
  { label: 'Red', value: '#DC2626' },
  { label: 'Blue', value: '#2563EB' },
  { label: 'Pink', value: '#DB2777' },
  { label: 'Green', value: '#16A34A' },
];

const PEN_SIZES = [
  { label: 'Fine', value: 2.5, dotClass: 'h-1.5 w-1.5' },
  { label: 'Medium', value: 4.5, dotClass: 'h-2.5 w-2.5' },
  { label: 'Bold', value: 7.5, dotClass: 'h-3.5 w-3.5' },
];

const CARD_TILTS = [
  '-rotate-1',
  'rotate-[0.8deg]',
  '-rotate-[0.6deg]',
  'rotate-[1.1deg]',
  '-rotate-[0.85deg]',
  'rotate-[0.55deg]',
];

function normalizeStyleId(rawId: string): CardStyleId {
  if (rawId === 'mint-wave' || rawId === 'watercolor' || rawId === 'sage') {
    return 'mint-wave';
  }
  if (rawId === 'candle-stamp') {
    return 'candle-stamp';
  }
  if (rawId === 'capybara-washi' || rawId === 'pastel' || rawId === 'kraft') {
    return 'capybara-washi';
  }
  return 'cream';
}

function StampRender({
  stamp,
  sizeClass = 'h-14 w-14',
}: {
  stamp: StampSelection;
  sizeClass?: string;
}) {
  if (stamp.kind === 'drawing') {
    return (
      <img
        src={stamp.dataUrl}
        alt="Hand-drawn guestbook stamp"
        className={`${sizeClass} object-contain select-none pointer-events-none`}
      />
    );
  }
  return (
    <StickerIllustration
      id={stamp.id}
      className={`${sizeClass} pointer-events-none`}
    />
  );
}

function CircularPostmark({ dateText }: { dateText: string }) {
  const uid = useId().replace(/:/g, '');
  const arcId = `${uid}-postmark-arc`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-4 -left-7 z-10 flex items-center select-none"
    >
      <svg
        viewBox="0 0 112 68"
        className="h-14 w-24 text-neutral-400/80"
        fill="none"
      >
        <defs>
          <path
            id={arcId}
            d="M 13,34 A 21,21 0 1,1 55,34"
          />
        </defs>
        <g transform="rotate(-10 34 34)">
          <circle
            cx="34"
            cy="34"
            r="26"
            stroke="currentColor"
            strokeWidth="1.15"
          />
          <circle
            cx="34"
            cy="34"
            r="17"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeDasharray="2 1.5"
          />
          <text
            fill="currentColor"
            fontSize="6.4"
            fontWeight="700"
            letterSpacing="1.1"
          >
            <textPath href={`#${arcId}`} startOffset="50%" textAnchor="middle">
              WORLD WIDE WEB
            </textPath>
          </text>
          <text
            x="34"
            y="38"
            textAnchor="middle"
            fill="currentColor"
            fontSize="7.5"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            {dateText}
          </text>
        </g>

        {/* 4 small horizontal wavy cancellation lines */}
        <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
          <path d="M58 21c5-2.6 10 2.6 15 0s10 2.6 15 0 10 2.6 15 0" />
          <path d="M58 29c5-2.6 10 2.6 15 0s10 2.6 15 0 10 2.6 15 0" />
          <path d="M58 37c5-2.6 10 2.6 15 0s10 2.6 15 0 10 2.6 15 0" />
          <path d="M58 45c5-2.6 10 2.6 15 0s10 2.6 15 0 10 2.6 15 0" />
        </g>
      </svg>
    </div>
  );
}

function MintWavyArt() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Organic horizontal wavy watercolor brush strokes */}
      <svg
        viewBox="0 0 600 360"
        preserveAspectRatio="none"
        className="h-full w-full opacity-55 mix-blend-multiply"
        fill="none"
      >
        <path
          d="M-20 48 Q 110 24, 240 50 T 500 44 T 630 56"
          stroke="#6EE7B7"
          strokeWidth="26"
          strokeLinecap="round"
          strokeOpacity="0.32"
        />
        <path
          d="M-20 112 Q 140 134, 290 106 T 560 122 T 640 108"
          stroke="#34D399"
          strokeWidth="20"
          strokeLinecap="round"
          strokeOpacity="0.22"
        />
        <path
          d="M-30 185 Q 120 162, 270 188 T 540 176 T 640 192"
          stroke="#A7F3D0"
          strokeWidth="30"
          strokeLinecap="round"
          strokeOpacity="0.4"
        />
        <path
          d="M-20 256 Q 150 280, 310 252 T 580 268 T 640 250"
          stroke="#6EE7B7"
          strokeWidth="22"
          strokeLinecap="round"
          strokeOpacity="0.25"
        />
        <path
          d="M-20 322 Q 130 302, 290 324 T 550 312 T 640 326"
          stroke="#10B981"
          strokeWidth="18"
          strokeLinecap="round"
          strokeOpacity="0.18"
        />
      </svg>

      {/* Subtle gently waved top & bottom paper contours */}
      <svg
        viewBox="0 0 600 14"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 h-2.5 w-full text-white/95"
        fill="currentColor"
      >
        <path d="M0 0 H600 V5 Q480 12 360 4 T120 7 T0 4 Z" />
      </svg>
      <svg
        viewBox="0 0 600 14"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-2.5 w-full text-white/95"
        fill="currentColor"
      >
        <path d="M0 14 H600 V9 Q460 2 330 10 T100 7 T0 10 Z" />
      </svg>
    </div>
  );
}

function CrimsonCandleStampArt() {
  return (
    <svg
      viewBox="0 0 130 130"
      aria-hidden="true"
      className="pointer-events-none absolute bottom-3 left-4 h-28 w-28 text-[#B91C1C]/75 mix-blend-multiply select-none"
      fill="none"
    >
      {/* Radiating linocut light rays */}
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M64 10v11" />
        <path d="M43 16l6 9" />
        <path d="M85 16l-6 9" />
        <path d="M29 31l10 5" />
        <path d="M99 31l-10 5" />
        <path d="M25 50l11 1" />
        <path d="M103 50l-11 1" />
      </g>
      {/* Glowing flame */}
      <path
        d="M64 25c4.5 6 7.5 11.2 7.5 16.5a7.5 7.5 0 0 1-15 0c0-5.3 3-10.5 7.5-16.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path
        d="M64 33c2 2.8 3.2 5.2 3.2 7.8a3.2 3.2 0 0 1-6.4 0c0-2.6 1.2-5 3.2-7.8Z"
        fill="currentColor"
        fillOpacity="0.35"
      />
      {/* Wick */}
      <path d="M64 49v5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      {/* Tapered candle body with wax drips */}
      <path
        d="M55 54h18v34H55V54Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M58 54v12a2 2 0 0 0 4 0V54M67 54v8a1.5 1.5 0 0 0 3 0V54"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Woodcut shading lines on candle */}
      <path d="M58 72h8M58 77h6M58 82h9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      {/* Vintage hand clasping the candle */}
      <path
        d="M36 93c6-5 12-7 19-6h22c4 0 7 2.8 7 6.2 0 3.4-3 6-7 6H58c4 3 10 4 17 4h11c3.5 0 6 2.3 6 5.3 0 3.2-2.7 5.5-6.5 5.5H48c-7 0-13-4-16-10l-7-10 11-1Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.1"
      />
      {/* Wrapped fingers */}
      <path d="M55 79c-4 0-6.5 2.2-6.5 4.8S51 88.5 55 88.5M73 74c4 0 6.5 2.2 6.5 4.8S77 83.5 73 83.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function CapybaraWashiTapeArt() {
  return (
    <svg
      viewBox="0 0 260 66"
      aria-hidden="true"
      className="pointer-events-none absolute bottom-3 left-3 h-14 w-56 -rotate-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.08)] select-none"
      fill="none"
    >
      {/* Torn-edge butter-yellow translucent washi tape strip */}
      <path
        d="M6 12l5 6-4 7 5 6-4 8 5 7-5 7c80-3 164-3 245 0l-4-7 5-7-4-8 5-6-4-7 4-6C174 14 89 14 6 12Z"
        fill="#FDE68A"
        fillOpacity="0.88"
      />
      {/* Subtle tape fiber stripe */}
      <path
        d="M10 17c78-2 158-2 238 0"
        stroke="#F59E0B"
        strokeOpacity="0.22"
        strokeWidth="1"
      />
      {/* Soft aqua pond ripple */}
      <ellipse cx="96" cy="44" rx="34" ry="8" fill="#BAE6FD" fillOpacity="0.72" />
      <ellipse cx="96" cy="45" rx="24" ry="4.5" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1" />

      {/* Left Cute Capybara soaking in pond */}
      <ellipse cx="88" cy="36" rx="16" ry="11" fill="#A16207" />
      <ellipse cx="75" cy="31" rx="8.5" ry="7" fill="#B45309" />
      <ellipse cx="78" cy="24" rx="2.5" ry="3" fill="#92400E" />
      <circle cx="72" cy="30" r="1.1" fill="#1C1917" />
      <path d="M68 33h3" stroke="#451A03" strokeWidth="1.2" strokeLinecap="round" />
      {/* Tiny orange/yuzu on capybara head */}
      <circle cx="76" cy="22" r="3.4" fill="#FB923C" />
      <path d="M76 18.5l1.8-1.5" stroke="#15803D" strokeWidth="1.2" strokeLinecap="round" />

      {/* Right Smaller Capybara chilling */}
      <ellipse cx="164" cy="38" rx="13" ry="9" fill="#B45309" />
      <ellipse cx="154" cy="33" rx="7" ry="6" fill="#92400E" />
      <circle cx="151.5" cy="32" r="1" fill="#1C1917" />
      <ellipse cx="157" cy="27" rx="2" ry="2.4" fill="#78350F" />

      {/* Tiny Red Tulips & Leaves */}
      <g>
        <path d="M36 46V31" stroke="#15803D" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M36 42c-4-2-6-5-5-8 3 1 5 4 5 8Z" fill="#22C55E" />
        <path d="M31 28c0-4 2.5-6 5-6s5 2 5 6c0 3-2.2 5-5 5s-5-2-5-5Z" fill="#EF4444" />

        <path d="M48 47V34" stroke="#15803D" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M44 31c0-3.5 2-5.2 4-5.2s4 1.7 4 5.2c0 2.5-1.8 4-4 4s-4-1.5-4-4Z" fill="#F87171" />

        <path d="M206 46V30" stroke="#15803D" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M206 41c4-2 6-5 5-8-3 1-5 4-5 8Z" fill="#22C55E" />
        <path d="M201 27c0-4 2.5-6 5-6s5 2 5 6c0 3-2.2 5-5 5s-5-2-5-5Z" fill="#EF4444" />

        <path d="M220 47V34" stroke="#15803D" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M216 31c0-3.5 2-5.2 4-5.2s4 1.7 4 5.2c0 2.5-1.8 4-4 4s-4-1.5-4-4Z" fill="#F87171" />
      </g>
    </svg>
  );
}

function PostcardPaperWrapper({
  styleId,
  className = '',
  children,
}: {
  styleId: string;
  className?: string;
  children: React.ReactNode;
}) {
  const normalized = normalizeStyleId(styleId);

  if (normalized === 'mint-wave') {
    return (
      <div
        className={`postcard-paper-mint relative overflow-hidden border-0 p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 md:p-8 ${className}`}
      >
        <MintWavyArt />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    );
  }

  if (normalized === 'candle-stamp') {
    return (
      <div
        className={`postcard-paper-cream relative overflow-hidden border-0 p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 md:p-8 ${className}`}
      >
        <CrimsonCandleStampArt />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    );
  }

  if (normalized === 'capybara-washi') {
    return (
      <div
        className={`postcard-paper-cream relative overflow-hidden border-0 p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 md:p-8 ${className}`}
      >
        <CapybaraWashiTapeArt />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    );
  }

  return (
    <div
      className={`postcard-paper-cream relative overflow-hidden border-0 p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 md:p-8 ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

function normalizeSafeUrl(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

function getShortPostmarkDate(): string {
  const now = new Date();
  const months = [
    'JAN',
    'FEB',
    'MAR',
    'APR',
    'MAY',
    'JUN',
    'JUL',
    'AUG',
    'SEP',
    'OCT',
    'NOV',
    'DEC',
  ];
  return `${months[now.getMonth()]} ${now.getDate()}`;
}

function getCompactDisplayDate(): string {
  const now = new Date();
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  return `${months[now.getMonth()]} ${now.getDate()}`;
}

export default function GuestbookPage() {
  const [entries, setEntries] = useState<GuestbookEntry[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved) as GuestbookEntry[];
      return Array.isArray(parsed)
        ? parsed.filter((item) => !String(item.id).startsWith('starter-'))
        : [];
    } catch {
      return [];
    }
  });

  const [styleIndex, setStyleIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [emailInput, setEmailInput] = useState('');

  // Stamp loaded onto the black rubber stamp handle + stamp applied onto the postcard
  const [loadedStamp, setLoadedStamp] = useState<StampSelection | null>(null);
  const [selectedStamp, setSelectedStamp] = useState<StampSelection | null>(
    null
  );
  const [cardDoodle, setCardDoodle] = useState<string | null>(null);
  const [stampAnimKey, setStampAnimKey] = useState(0);
  const [handlePressing, setHandlePressing] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  // Draggable black stamp refs & state
  const stampSlotRef = useRef<HTMLButtonElement>(null);
  const draggableStampRef = useRef<HTMLDivElement>(null);
  const dragSessionRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    moved: boolean;
  } | null>(null);
  const [isDraggingStamp, setIsDraggingStamp] = useState(false);
  const [isOverStampTarget, setIsOverStampTarget] = useState(false);

  // Canvas drawing state
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const [penColor, setPenColor] = useState(PEN_COLORS[0].value);
  const [penSize, setPenSize] = useState(PEN_SIZES[1].value);
  const [history, setHistory] = useState<ImageData[]>([]);
  const [hasStrokes, setHasStrokes] = useState(false);

  const activeStyle = CARD_STYLES[styleIndex];
  const todayShortDate = getShortPostmarkDate();

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota errors
    }

    const targets = document.querySelectorAll<HTMLElement>(
      '[data-reveal]:not(.is-visible)'
    );
    if (targets.length === 0) return;

    const revealInView = () => {
      const vh = window.innerHeight || 900;
      targets.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh - 12) {
          el.classList.add('is-visible');
        }
      });
    };

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (observed) => {
        observed.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -12px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    revealInView();
    return () => observer.disconnect();
  }, [entries]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);

    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx && history.length === 0 && !hasStrokes) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }

    return () => document.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, history.length, hasStrokes]);

  const triggerStampPress = () => {
    setStampAnimKey((prev) => prev + 1);
    setHandlePressing(true);
    window.setTimeout(() => setHandlePressing(false), 260);
  };

  const applyStampToPostcard = (stamp: StampSelection) => {
    setLoadedStamp(stamp);
    setSelectedStamp(stamp);
    triggerStampPress();
  };

  const checkPointerOverStampSlot = (clientX: number, clientY: number) => {
    const slotEl = stampSlotRef.current;
    if (!slotEl) return false;
    const rect = slotEl.getBoundingClientRect();
    const pad = 36;
    return (
      clientX >= rect.left - pad &&
      clientX <= rect.right + pad &&
      clientY >= rect.top - pad &&
      clientY <= rect.bottom + pad
    );
  };

  const handleStampPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragSessionRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
    setIsDraggingStamp(true);
  };

  const handleStampPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const session = dragSessionRef.current;
    if (!session || session.pointerId !== e.pointerId) return;

    const dx = e.clientX - session.startX;
    const dy = e.clientY - session.startY;
    if (!session.moved && Math.hypot(dx, dy) > 5) {
      session.moved = true;
    }

    if (draggableStampRef.current) {
      draggableStampRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    }

    setIsOverStampTarget(checkPointerOverStampSlot(e.clientX, e.clientY));
  };

  const finishStampDrag = (
    e: React.PointerEvent<HTMLDivElement>,
    cancelled: boolean
  ) => {
    const session = dragSessionRef.current;
    if (!session || session.pointerId !== e.pointerId) return;

    const droppedOnSlot =
      !cancelled && checkPointerOverStampSlot(e.clientX, e.clientY);
    const wasTap = !cancelled && !session.moved;

    dragSessionRef.current = null;
    setIsDraggingStamp(false);
    setIsOverStampTarget(false);

    if (draggableStampRef.current) {
      draggableStampRef.current.style.transform = '';
    }

    if (droppedOnSlot || wasTap) {
      const toApply: StampSelection = loadedStamp ?? {
        kind: 'preset',
        id: 'gold-star',
      };
      applyStampToPostcard(toApply);
    }
  };

  const cycleStyle = (delta: number) => {
    setStyleIndex(
      (prev) => (prev + delta + CARD_STYLES.length) % CARD_STYLES.length
    );
  };

  const getCanvasPoint = (
    e: React.PointerEvent<HTMLCanvasElement>,
    canvas: HTMLCanvasElement
  ) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.setPointerCapture(e.pointerId);
    const snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setHistory((prev) => [...prev.slice(-19), snapshot]);

    const { x, y } = getCanvasPoint(e, canvas);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = penSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineTo(x + 0.01, y + 0.01);
    ctx.stroke();

    isDrawingRef.current = true;
    setHasStrokes(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCanvasPoint(e, canvas);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const handleUndoStroke = () => {
    const canvas = canvasRef.current;
    if (!canvas || history.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const previous = history[history.length - 1];
    ctx.putImageData(previous, 0, 0);
    setHistory((prev) => prev.slice(0, -1));
    if (history.length <= 1) {
      setHasStrokes(false);
    }
  };

  const handleClearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setHistory([]);
    setHasStrokes(false);
  };

  const handleUseDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    applyStampToPostcard({ kind: 'drawing', dataUrl });
  };

  const handleUseAsCardDoodle = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    setCardDoodle(dataUrl);
  };

  const handleSelectSticker = (id: StickerStampId) => {
    applyStampToPostcard({ kind: 'preset', id });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedMsg = message.trim();
    const trimmedName = name.trim();

    if (!trimmedMsg) {
      setFormError('Please write a short note on your postcard before submitting.');
      return;
    }
    if (!trimmedName) {
      setFormError('Please enter your name in the bottom-right corner.');
      return;
    }

    const finalStamp: StampSelection = selectedStamp ??
      loadedStamp ?? {
        kind: 'preset',
        id: 'gold-star',
      };
    const safeUrl = normalizeSafeUrl(urlInput);
    const newEntry: GuestbookEntry = {
      id: `gb-${Date.now()}`,
      name: trimmedName,
      ...(safeUrl ? { url: safeUrl } : {}),
      message: trimmedMsg,
      styleId: activeStyle,
      stamp: finalStamp,
      ...(cardDoodle ? { doodleDataUrl: cardDoodle } : {}),
      dateLabel: getCompactDisplayDate(),
      shortDate: getShortPostmarkDate(),
    };

    setEntries((prev) => [newEntry, ...prev]);
    setMessage('');
    setName('');
    setUrlInput('');
    setEmailInput('');
    setSelectedStamp(null);
    setCardDoodle(null);
    setFormError(null);
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3000);
  };

  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 pt-14 md:pt-20">
        {/* 2. PAGE HEADER */}
        <div>
          <p
            data-reveal-hero
            className="reveal mb-2 text-xs font-bold uppercase tracking-widest text-black"
          >
            COMMUNITY
          </p>
          <h1
            data-reveal-hero
            className="reveal reveal-delay-100 mb-3 text-6xl font-black tracking-tight text-black md:text-7xl"
          >
            Guestbook
          </h1>
          <p
            data-reveal-hero
            className="reveal reveal-delay-200 mb-10 max-w-2xl text-base text-neutral-700 md:text-lg"
          >
            Stop by, leave a note, pick or doodle a stamp, and leave a trace on
            the wall.
          </p>
        </div>

        {/* 3. INTERACTIVE POSTCARD COMPOSER + DRAGGABLE 3D RUBBER STAMP */}
        <form onSubmit={handleSubmit} className="mx-auto max-w-3xl">
          <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-start lg:justify-center">
            {/* Centerpiece Postcard Card (Zero dark borders, raw paper edges) */}
            <div data-reveal-hero className="reveal reveal-delay-200 w-full max-w-2xl flex-1">
              <PostcardPaperWrapper styleId={activeStyle}>
                {cardDoodle && (
                  <img
                    src={cardDoodle}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 h-full w-full object-contain opacity-20 mix-blend-multiply"
                  />
                )}

                <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-12">
                  {/* Left Side: Monospace Message Area */}
                  <div className="flex flex-col justify-between md:col-span-7 md:border-r md:border-slate-800/12 md:pr-6">
                    <div>
                      <label htmlFor="guestbook-message" className="sr-only">
                        Postcard message
                      </label>
                      <textarea
                        id="guestbook-message"
                        rows={6}
                        maxLength={320}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (formError) setFormError(null);
                        }}
                        placeholder="Leave a message, ask me anything, or draw me something cute in the stamp..."
                        className="w-full resize-none bg-transparent font-mono text-sm leading-relaxed text-neutral-800 placeholder:text-neutral-400 focus:outline-none"
                      />
                    </div>

                    <div className="mt-4 flex items-center justify-end pt-3 font-mono text-[11px] font-medium tracking-widest text-neutral-400">
                      <span>{message.length}/320</span>
                    </div>
                  </div>

                  {/* Right Side: Perforated White Stamp Slot + Cursive/Monospace Fields */}
                  <div className="flex flex-col justify-between gap-6 md:col-span-5">
                    {/* Top-Right Perforated White Postage Stamp Slot */}
                    <div className="flex flex-col items-end">
                      <div className="relative">
                        <button
                          ref={stampSlotRef}
                          type="button"
                          onClick={() => setDrawerOpen((prev) => !prev)}
                          aria-label="Open stickers and stamp drawing pad"
                          className={`postage-stamp-perforated relative flex h-24 w-24 cursor-pointer items-center justify-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
                            isOverStampTarget
                              ? 'scale-110 ring-2 ring-black/25'
                              : 'hover:scale-[1.02]'
                          }`}
                        >
                          {selectedStamp ? (
                            <div
                              key={stampAnimKey}
                              className="animate-stamp-press flex items-center justify-center"
                            >
                              <StampRender
                                stamp={selectedStamp}
                                sizeClass="h-16 w-16"
                              />
                            </div>
                          ) : (
                            <Plus
                              className="h-5 w-5 text-neutral-400"
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />
                          )}
                        </button>

                        {selectedStamp && (
                          <CircularPostmark dateText={todayShortDate} />
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setDrawerOpen((prev) => !prev)}
                        className="mt-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-500 underline-offset-2 hover:text-black hover:underline"
                      >
                        draw stamp
                      </button>
                    </div>

                    {/* Bottom-Right Fields */}
                    <div className="space-y-2.5">
                      <div>
                        <label htmlFor="guestbook-name" className="sr-only">
                          Your name
                        </label>
                        <input
                          id="guestbook-name"
                          type="text"
                          maxLength={60}
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (formError) setFormError(null);
                          }}
                          placeholder="Your name"
                          className="font-handwriting w-full border-b border-slate-800/20 bg-transparent py-1 text-2xl font-bold text-[#1B2A4A] placeholder:text-neutral-400 focus:border-[#1B2A4A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="guestbook-url" className="sr-only">
                          URL (optional)
                        </label>
                        <input
                          id="guestbook-url"
                          type="text"
                          maxLength={120}
                          value={urlInput}
                          onChange={(e) => setUrlInput(e.target.value)}
                          placeholder="URL (optional)"
                          className="w-full border-b border-slate-800/15 bg-transparent py-1.5 font-mono text-xs text-[#1B2A4A] placeholder:text-neutral-400 focus:border-[#1B2A4A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="guestbook-email" className="sr-only">
                          Email (optional)
                        </label>
                        <input
                          id="guestbook-email"
                          type="email"
                          maxLength={100}
                          value={emailInput}
                          onChange={(e) => setEmailInput(e.target.value)}
                          placeholder="Email (optional)"
                          className="w-full border-b border-slate-800/15 bg-transparent py-1.5 font-mono text-xs text-[#1B2A4A] placeholder:text-neutral-400 focus:border-[#1B2A4A] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </PostcardPaperWrapper>
            </div>

            {/* Tilted Matte-Black 3D Wooden/Rubber Stamp (Clean top-down knob + slow gentle float) */}
            <div
              data-reveal-hero
              className="reveal reveal-delay-300 relative z-30 flex shrink-0 items-center justify-center pt-4 lg:pt-10 lg:pl-2"
            >
              <div
                ref={draggableStampRef}
                role="button"
                tabIndex={0}
                onPointerDown={handleStampPointerDown}
                onPointerMove={handleStampPointerMove}
                onPointerUp={(e) => finishStampDrag(e, false)}
                onPointerCancel={(e) => finishStampDrag(e, true)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    applyStampToPostcard(
                      loadedStamp ?? { kind: 'preset', id: 'gold-star' }
                    );
                  }
                }}
                aria-label="Drag onto postcard to stamp, or click to stamp"
                title="Drag onto the stamp box or click to stamp"
                className={`group relative flex touch-none select-none items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
                  isDraggingStamp
                    ? 'z-40 cursor-grabbing scale-105 rotate-[-6deg]'
                    : handlePressing
                      ? 'cursor-grab translate-y-2 scale-95 rotate-[-12deg] transition-transform duration-200'
                      : 'animate-stamp-idle-float cursor-grab transition-transform duration-300 ease-out hover:scale-[1.03]'
                }`}
              >
                {/* Sleek Rectangular Matte-Black Wooden Base */}
                <div className="relative flex h-28 w-20 items-center justify-center rounded-[4px] border-t border-white/15 bg-gradient-to-br from-[#27272A] via-[#121214] to-[#08080A] shadow-[0_14px_28px_rgba(0,0,0,0.22)]">
                  {/* Subtle inner beveled recess */}
                  <div className="pointer-events-none absolute inset-[3px] rounded-[3px] border border-white/[0.06]" />

                  {/* Smooth Deep Matte-Black Circular Handle Knob */}
                  <div className="relative z-10 h-11 w-11 rounded-full bg-[radial-gradient(circle_at_34%_28%,#43434A_0%,#1A1A1E_52%,#08080A_100%)] shadow-[0_8px_16px_rgba(0,0,0,0.55),inset_0_1.5px_2px_rgba(255,255,255,0.2)]" />

                  {/* Loaded Stamp Preview Peeking Cleanly at Bottom Face Lip */}
                  {loadedStamp && (
                    <div className="pointer-events-none absolute -bottom-2.5 left-1/2 z-20 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-white/95 p-0.5 shadow-[0_3px_8px_rgba(0,0,0,0.22)]">
                      <StampRender stamp={loadedStamp} sizeClass="h-6 w-6" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Centered Light-Bordered Rounded Pill Controls */}
          <div className="mx-auto mt-7 flex max-w-2xl flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center rounded-full border border-neutral-300 bg-white px-1.5 py-0.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:border-neutral-400">
              <button
                type="button"
                onClick={() => cycleStyle(-1)}
                aria-label="Previous postcard style"
                className="rounded-full p-1 text-neutral-500 transition hover:text-black"
              >
                <ChevronLeft className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() => cycleStyle(1)}
                className="px-2 py-1 font-mono text-xs font-medium text-neutral-700 transition hover:text-black"
              >
                Style
              </button>
              <button
                type="button"
                onClick={() => cycleStyle(1)}
                aria-label="Next postcard style"
                className="rounded-full p-1 text-neutral-500 transition hover:text-black"
              >
                <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 py-1.5 font-mono text-xs font-medium text-neutral-700 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:border-neutral-400 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <Pencil className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
              <span>Draw</span>
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 py-1.5 font-mono text-xs font-medium text-neutral-700 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:border-neutral-400 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <Play className="h-3 w-3 fill-neutral-700" aria-hidden="true" />
              <span>Submit</span>
            </button>
          </div>

          {formError && (
            <p
              role="alert"
              className="mx-auto mt-4 max-w-2xl border border-black bg-neutral-100 px-4 py-2.5 text-center text-sm font-semibold text-black"
            >
              {formError}
            </p>
          )}

          {submittedNotice && (
            <p
              role="status"
              className="mx-auto mt-4 max-w-2xl border border-black bg-black px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Postcard stamped and pinned to the wall below!
            </p>
          )}

          {/* CLEAN BORDERLESS STICKER CLUSTER & FREEHAND DRAWING PAD */}
          {drawerOpen && (
            <div className="relative mx-auto mt-6 max-w-2xl rounded-2xl border border-black/15 bg-[#FAF8F4] p-5 shadow-[0_14px_34px_rgba(0,0,0,0.08)] sm:p-6">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close sticker and drawing tray"
                className="absolute top-3.5 right-3.5 flex h-7 w-7 items-center justify-center rounded-full text-neutral-500 transition hover:bg-black/5 hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
                {/* Pure Open Cluster of Floating Stickers (No boxes, no borders, no captions) */}
                <div className="grid flex-1 grid-cols-4 place-items-center gap-3 sm:gap-4">
                  {STICKER_STAMPS.map((sticker) => {
                    const isActive =
                      loadedStamp?.kind === 'preset' &&
                      loadedStamp.id === sticker.id;
                    return (
                      <button
                        key={sticker.id}
                        type="button"
                        onClick={() => handleSelectSticker(sticker.id)}
                        aria-label={sticker.label}
                        className={`cursor-pointer rounded-full p-1 transition-transform duration-150 hover:scale-115 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
                          isActive
                            ? 'scale-110 ring-2 ring-black/25 ring-offset-2 ring-offset-[#FAF8F4]'
                            : ''
                        }`}
                      >
                        <StickerIllustration
                          id={sticker.id}
                          className="h-12 w-12 sm:h-13 sm:w-13"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Divider */}
                <div
                  aria-hidden="true"
                  className="hidden h-48 w-px bg-black/10 md:block"
                />

                {/* Simple Freehand Drawing Pad Right Beside Stickers */}
                <div className="flex shrink-0 flex-col items-center gap-2.5">
                  <div className="rounded-lg border border-dashed border-black/30 bg-white p-1">
                    <canvas
                      ref={canvasRef}
                      width={176}
                      height={176}
                      onPointerDown={handlePointerDown}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onPointerLeave={handlePointerUp}
                      className="h-[176px] w-[176px] cursor-crosshair touch-none rounded bg-white"
                    />
                  </div>

                  {/* Minimal Color & Size Dots + Actions */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {PEN_COLORS.map((swatch) => (
                        <button
                          key={swatch.value}
                          type="button"
                          onClick={() => setPenColor(swatch.value)}
                          aria-label={`Pen color ${swatch.label}`}
                          className={`h-4 w-4 rounded-full transition ${
                            penColor === swatch.value
                              ? 'scale-120 ring-2 ring-black ring-offset-1'
                              : 'opacity-75 hover:opacity-100'
                          }`}
                          style={{ backgroundColor: swatch.value }}
                        />
                      ))}
                    </div>

                    <span className="h-3.5 w-px bg-black/15" aria-hidden="true" />

                    <div className="flex items-center gap-1">
                      {PEN_SIZES.map((size) => (
                        <button
                          key={size.label}
                          type="button"
                          onClick={() => setPenSize(size.value)}
                          aria-label={`Brush size ${size.label}`}
                          className={`flex h-5 w-5 items-center justify-center rounded-full transition ${
                            penSize === size.value
                              ? 'bg-black/10 ring-1 ring-black'
                              : 'hover:bg-black/5'
                          }`}
                        >
                          <span
                            className={`rounded-full bg-black ${size.dotClass}`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleUndoStroke}
                      disabled={history.length === 0}
                      aria-label="Undo stroke"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-black/25 bg-white text-black transition hover:border-black disabled:opacity-35"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleClearCanvas}
                      aria-label="Clear drawing"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-black/25 bg-white text-black transition hover:border-black"
                    >
                      <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleUseDrawing}
                      className="rounded-full bg-black px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white transition hover:bg-neutral-800"
                    >
                      Use Drawing
                    </button>
                    <button
                      type="button"
                      onClick={handleUseAsCardDoodle}
                      className="rounded-full border border-black/25 bg-white px-3 py-1.5 text-[11px] font-semibold text-neutral-700 transition hover:border-black hover:text-black"
                    >
                      on card
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </form>

        {/* 4. COLLECTED STAMPS & POSTCARDS WALL BELOW */}
        <div className="mt-16 mb-24 border-t border-black/15 pt-12">
          <p
            data-reveal
            className="reveal mb-5 text-center text-sm font-medium text-neutral-500"
          >
            {entries.length} {entries.length === 1 ? 'postcard' : 'postcards'}{' '}
            received
          </p>

          {entries.length === 0 ? (
            <div
              data-reveal
              className="reveal mx-auto max-w-md border-[1.5px] border-dashed border-black/30 bg-white px-6 py-10 text-center"
            >
              <p className="font-mono text-sm text-neutral-600">
                No notes yet — be the first to leave a trace above.
              </p>
            </div>
          ) : (
            <>
              {/* Stamp Drawings Collected Strip */}
              <div data-reveal className="reveal mb-12 text-center">
                <p className="mb-4 text-[11px] font-bold uppercase tracking-widest text-neutral-500">
                  Stamp drawings collected
                </p>
                <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-3">
                  {entries.map((entry) => (
                    <div
                      key={`stamp-${entry.id}`}
                      title={`Stamp from ${entry.name}`}
                      className="postage-stamp-perforated flex h-16 w-16 items-center justify-center p-1.5"
                    >
                      <StampRender stamp={entry.stamp} sizeClass="h-10 w-10" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Postcards Received Grid */}
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {entries.map((entry, idx) => {
                  const delayClass =
                    idx % 3 === 1
                      ? 'reveal-delay-100'
                      : idx % 3 === 2
                        ? 'reveal-delay-200'
                        : '';
                  const tiltClass = CARD_TILTS[idx % CARD_TILTS.length];
                  return (
                    <article
                      key={entry.id}
                      data-reveal
                      className={`reveal ${delayClass} ${tiltClass} transition-transform duration-200 hover:rotate-0`}
                    >
                      <PostcardPaperWrapper
                        styleId={entry.styleId}
                        className="h-full"
                      >
                        {entry.doodleDataUrl && (
                          <img
                            src={entry.doodleDataUrl}
                            alt=""
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 z-0 h-full w-full object-contain opacity-20 mix-blend-multiply"
                          />
                        )}

                        <div className="relative z-10 flex min-h-[210px] flex-col justify-between">
                          {/* Top Row: Perforated White Stamp + Faint Ink Postmark */}
                          <div className="flex items-start justify-end">
                            <div className="relative">
                              <div className="postage-stamp-perforated flex h-16 w-16 shrink-0 items-center justify-center p-1">
                                <StampRender
                                  stamp={entry.stamp}
                                  sizeClass="h-10 w-10"
                                />
                              </div>
                              <CircularPostmark
                                dateText={entry.shortDate || entry.dateLabel}
                              />
                            </div>
                          </div>

                          {/* Handwritten Navy-Ink Message */}
                          <p className="font-handwriting my-5 whitespace-pre-line text-2xl font-semibold leading-snug text-[#1B2A4A]">
                            {entry.message}
                          </p>

                          {/* Handwritten Navy-Ink Sender Name & Tucked Muted Date */}
                          <div className="flex flex-col items-end pt-2 text-right">
                            {entry.url ? (
                              <a
                                href={entry.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-handwriting inline-flex items-center gap-1 text-xl font-bold text-[#1B2A4A] underline-offset-4 hover:underline"
                              >
                                <span>— {entry.name}</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 font-sans"
                                  aria-hidden="true"
                                />
                              </a>
                            ) : (
                              <span className="font-handwriting text-xl font-bold text-[#1B2A4A]">
                                — {entry.name}
                              </span>
                            )}
                            <span className="mt-0.5 font-mono text-[11px] text-neutral-500/85">
                              {entry.dateLabel}
                            </span>
                          </div>
                        </div>
                      </PostcardPaperWrapper>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
