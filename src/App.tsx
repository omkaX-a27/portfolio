/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Menu,
  X,
} from 'lucide-react';
import AboutPage from './components/AboutPage';
import ProjectsPage from './components/ProjectsPage';
import ProjectDetailPage from './components/ProjectDetailPage';
import WritingPage from './components/WritingPage';
import ResourcesPage from './components/ResourcesPage';
import NowPage from './components/NowPage';
import GuestbookPage from './components/GuestbookPage';
import {
  PROJECTS,
  getProjectBySlug,
  type ProjectSlug,
} from './data/projects';

type AppRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'projects' }
  | { page: 'writing' }
  | { page: 'resources' }
  | { page: 'now' }
  | { page: 'guestbook' }
  | { page: 'project-detail'; slug: ProjectSlug };

function getInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return { page: 'home' };
  const normalizedPath = window.location.pathname
    .toLowerCase()
    .replace(/\/+$/, '')
    .replace(/\.html$/, '');

  if (normalizedPath === '/projects/phenomenalpablo') {
    return { page: 'project-detail', slug: 'phenomenalpablo' };
  }
  if (normalizedPath === '/projects/vibelink') {
    return { page: 'project-detail', slug: 'vibelink' };
  }
  if (normalizedPath === '/projects/d0xa') {
    return { page: 'project-detail', slug: 'd0xa' };
  }
  if (normalizedPath === '/about' || window.location.hash === '#about-page') {
    return { page: 'about' };
  }
  if (
    normalizedPath === '/projects' ||
    window.location.hash === '#projects-page'
  ) {
    return { page: 'projects' };
  }
  if (
    normalizedPath === '/writing' ||
    window.location.hash === '#writing-page'
  ) {
    return { page: 'writing' };
  }
  if (
    normalizedPath === '/resources' ||
    window.location.hash === '#resources-page'
  ) {
    return { page: 'resources' };
  }
  if (normalizedPath === '/now' || window.location.hash === '#now-page') {
    return { page: 'now' };
  }
  if (
    normalizedPath === '/guestbook' ||
    window.location.hash === '#guestbook-page'
  ) {
    return { page: 'guestbook' };
  }
  return { page: 'home' };
}

const EMAIL_ADDRESS = 'omkar.dutta050@gmail.com';
const INSTAGRAM_URL = 'https://instagram.com/phenomena1pablo';
const LINKEDIN_URL = 'https://www.linkedin.com/in/omkar-dutta-989ba83a9/';
const YOUTUBE_URL = 'https://www.youtube.com/@phenomenalpablo-omkardutta';
const SITE_LOGO_SRC = '/src/assets/images/site_logo_inverted_black_1795774354639.jpg';
const MARQUEE_SEGMENT =
  'ETERNAL WISDOM, MODERN VOICE • BUILDER • AUTHOR • ETERNAL WISDOM, MODERN VOICE • BUILDER • AUTHOR • ';

interface Venture {
  id: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel?: string;
  href?: string;
  projectSlug?: ProjectSlug;
  external?: boolean;
  comment?: string;
  /** Optional custom logo image path/URL (e.g. "/logos/orynx.svg"). Falls back to built-in mark when omitted. */
  logoSrc?: string;
}

const VENTURES: Venture[] = [
  {
    id: 'orynx',
    badge: 'Web & Digital Solutions • Founder',
    title: 'ORYNX',
    description:
      'Websites that actually work. Building high-utility websites, landing pages, and digital experiences that solve real business problems.',
    logoSrc: '/src/assets/images/orynx_logo_1795771739067.jpg',
  },
  {
    id: 'phenomenal-pablo',
    badge: 'Media & Editorial • 25K+ Community',
    title: 'Phenomenal PABLO',
    description:
      'Thoughtful storytelling bridging psychology, human behaviour, entrepreneurship, and ancient Indian philosophy for a modern generation.',
    ctaLabel: 'Explore @phenomena1pablo ↗',
    href: INSTAGRAM_URL,
    external: true,
    logoSrc: '/src/assets/images/phenomenal_pablo_logo_outlined_1795772049910.jpg',
  },
  {
    id: 'd0xa-writing',
    badge: 'Product Concept & Literature',
    title: 'D0XA & Published Work',
    description:
      "Exploring gamified digital tools with D0XA alongside independent writing, including my book 'Phenomenal PABLO: My Journey, My Lessons.'",
    ctaLabel: 'Explore D0XA →',
    href: '/projects/d0xa',
    projectSlug: 'd0xa',
    logoSrc: '/src/assets/images/regenerated_image_1795771896474.png',
  },
];

function VentureLogo({ venture }: { venture: Venture }) {
  const [imgError, setImgError] = useState(false);

  if (venture.logoSrc && !imgError) {
    return (
      <img
        src={venture.logoSrc}
        alt={`${venture.title} logo`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-contain"
      />
    );
  }

  if (venture.id === 'orynx') {
    return (
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 text-black"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        aria-hidden="true"
      >
        <rect x="5" y="5" width="22" height="22" />
        <circle cx="16" cy="16" r="5.5" />
      </svg>
    );
  }

  if (venture.id === 'phenomenal-pablo') {
    return (
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 text-black"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        aria-hidden="true"
      >
        <path d="M10 26V6h8.5a5.5 5.5 0 0 1 0 11H10" />
        <line x1="10" y1="26" x2="15" y2="26" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 32 32"
      className="h-7 w-7 text-black"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
    >
      <path d="M7 7h7a9 9 0 0 1 0 18H7V7Z" />
      <line x1="13" y1="12" x2="13" y2="20" />
    </svg>
  );
}

interface HighlightItem {
  id: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle: string;
  category: string;
}

const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'pablo-community',
    imageSrc: '/src/assets/images/highlight_community_media_1795772599373.jpg',
    imageAlt: 'Podcast microphone and open journal representing Phenomenal PABLO content',
    title: 'Built Phenomenal PABLO to 25K+ followers across platforms.',
    subtitle:
      '15K+ on Instagram through educational storytelling on psychology and self-development.',
    category: 'Content & Media',
  },
  {
    id: 'orynx-solutions',
    imageSrc: '/src/assets/images/highlight_orynx_web_1795772600902.jpg',
    imageAlt: 'Minimalist laptop and wireframe blueprint representing ORYNX digital solutions',
    title: 'Founded ORYNX digital solutions.',
    subtitle:
      'Delivered real-world websites and UI/UX systems for businesses and organizations.',
    category: 'Entrepreneurship',
  },
  {
    id: 'nec-junior',
    imageSrc: '/src/assets/images/regenerated_image_1795773358071.png',
    imageAlt: 'Geometric metallic trophy on a white plinth representing NEC Junior finalist honor',
    title: 'National Finalist (AIR 101), NEC Junior.',
    subtitle: 'Ranked 101 out of ~3,500 participating school teams nationwide.',
    category: 'Competition',
  },
  {
    id: 'published-book',
    imageSrc: '/src/assets/images/highlight_published_book_1795772601662.jpg',
    imageAlt: 'Open hardcover book and black pen representing published independent book',
    title: "Published 'Phenomenal PABLO: My Journey, My Lessons.'",
    subtitle:
      'Independent book on self-awareness, discipline, and personal philosophy.',
    category: 'Author',
  },
  {
    id: 'ecell-media',
    imageSrc: '/src/assets/images/regenerated_image_1795773361098.png',
    imageAlt: 'Studio broadcast microphone representing podcasts and media features',
    title: 'IIT Bombay E-Cell Campus Ambassador & Media Features.',
    subtitle:
      'Participated in youth entrepreneurship initiatives, podcasts, and features in WowNews24x7 & Red FM Bangla.',
    category: 'Initiatives & Media',
  },
  {
    id: 'civic-research',
    imageSrc: '/src/assets/images/highlight_civic_research_1795772601855.jpg',
    imageAlt: 'Printed civic survey charts and grid sheets representing research contributions',
    title: 'Civic & Youth Survey Contributions.',
    subtitle:
      'Contributed to Democracy Observatory initiatives and a youth political survey with former IAS officer Debasish Sen.',
    category: 'Research',
  },
];

function HighlightThumb({ item }: { item: HighlightItem }) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-neutral-100 text-[10px] font-extrabold uppercase tracking-wider text-black">
        {item.category.slice(0, 2)}
      </div>
    );
  }

  return (
    <img
      src={item.imageSrc}
      alt={item.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className="h-full w-full object-contain"
    />
  );
}

function BrandMonogram({ inverted = false }: { inverted?: boolean }) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <span
        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden ${
          inverted ? 'bg-black' : 'bg-transparent'
        }`}
      >
        <img
          src={SITE_LOGO_SRC}
          alt="Omkar Dutta website logo"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`h-full w-full object-contain ${
            inverted ? 'invert' : 'mix-blend-multiply'
          }`}
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center text-xs font-extrabold tracking-tighter ${
        inverted ? 'bg-black text-white' : 'bg-white text-black'
      }`}
      aria-hidden="true"
    >
      OP
    </span>
  );
}

interface CountUpMetricProps {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

function CountUpMetric({
  target,
  prefix = '',
  suffix = '',
  duration = 1250,
}: CountUpMetricProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = elRef.current;
    if (!node) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      setDisplayValue(target);
      return;
    }

    let rafId: number | null = null;
    let hasTriggered = false;

    const startAnimation = () => {
      if (hasTriggered) return;
      hasTriggered = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.round(eased * target));

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplayValue(target);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startAnimation();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [target, duration]);

  return (
    <div
      ref={elRef}
      className="text-3xl font-extrabold tracking-tight text-black tabular-nums md:text-4xl"
    >
      {prefix}
      {displayValue}
      {suffix}
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(getInitialRoute);
  const activePage = route.page;
  const routeKey =
    route.page === 'project-detail' ? `project-${route.slug}` : route.page;
  const isProjectsActive =
    activePage === 'projects' || activePage === 'project-detail';
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'projects' | 'content' | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryScope, setInquiryScope] = useState('Business Website / ORYNX');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [copiedInquiry, setCopiedInquiry] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
        setProjectModalOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const syncFromUrl = () => {
      setRoute(getInitialRoute());
    };
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  useEffect(() => {
    if (route.page === 'about') {
      document.title = 'About — Omkar Dutta (Phenomenal PABLO)';
    } else if (route.page === 'projects') {
      document.title = 'Projects — Omkar Dutta (Phenomenal PABLO)';
    } else if (route.page === 'writing') {
      document.title = 'Writing — Omkar Dutta (Phenomenal PABLO)';
    } else if (route.page === 'resources') {
      document.title = 'Resources — Omkar Dutta (Phenomenal PABLO)';
    } else if (route.page === 'now') {
      document.title = 'Now — Omkar Dutta (Phenomenal PABLO)';
    } else if (route.page === 'guestbook') {
      document.title = 'Guestbook — Omkar Dutta (Phenomenal PABLO)';
    } else if (route.page === 'project-detail') {
      const entry = getProjectBySlug(route.slug);
      document.title = `${entry.title} — Omkar Dutta`;
    } else {
      document.title = 'Omkar Dutta — Phenomenal PABLO';
    }
  }, [route]);

  useEffect(() => {
    const heroElements = document.querySelectorAll<HTMLElement>('[data-reveal-hero]');
    const frameId = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        heroElements.forEach((el) => el.classList.add('is-visible'));
      });
    });

    const scrollElements = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const revealVisibleInViewport = () => {
      const vh = window.innerHeight || 900;
      scrollElements.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh - 12) {
          el.classList.add('is-visible');
        }
      });
    };

    if (!('IntersectionObserver' in window)) {
      scrollElements.forEach((el) => el.classList.add('is-visible'));
      return () => window.cancelAnimationFrame(frameId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -12px 0px' }
    );

    scrollElements.forEach((el) => observer.observe(el));
    revealVisibleInViewport();
    window.addEventListener('scroll', revealVisibleInViewport, { passive: true });

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', revealVisibleInViewport);
      observer.disconnect();
    };
  }, [routeKey]);

  const navigateToPage = (
    page:
      | 'home'
      | 'about'
      | 'projects'
      | 'writing'
      | 'resources'
      | 'now'
      | 'guestbook'
  ) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setRoute({ page });
    try {
      const targetPath =
        page === 'about'
          ? '/about'
          : page === 'projects'
            ? '/projects'
            : page === 'writing'
              ? '/writing'
              : page === 'resources'
                ? '/resources'
                : page === 'now'
                  ? '/now'
                  : page === 'guestbook'
                    ? '/guestbook'
                    : '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath);
      }
    } catch {
      // Ignore history push restrictions if any
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToProjectDetail = (slug: ProjectSlug) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setRoute({ page: 'project-detail', slug });
    try {
      const targetPath = `/projects/${slug}`;
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath);
      }
    } catch {
      // Ignore history push restrictions if any
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (id === 'top') {
      navigateToPage('home');
      return;
    }

    if (activePage !== 'home') {
      setRoute({ page: 'home' });
      try {
        window.history.pushState(null, '', `/#${id}`);
      } catch {
        // Ignore history push restrictions if any
      }
      window.setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Inquiry — ${inquiryScope}${inquiryName ? ` (${inquiryName})` : ''}`
    );
    const body = encodeURIComponent(
      `Hi Omkar,\n\nName: ${inquiryName || '—'}\nScope: ${inquiryScope}\n\n${
        inquiryMessage || 'I would like to discuss a project with ORYNX.'
      }`
    );
    return `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
  };

  const handleCopyInquiry = async () => {
    const summary = `To: ${EMAIL_ADDRESS}\nSubject: Project Inquiry — ${inquiryScope}\nName: ${
      inquiryName || '—'
    }\n\n${inquiryMessage || 'I would like to discuss a project with ORYNX.'}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedInquiry(true);
      window.setTimeout(() => setCopiedInquiry(false), 2200);
    } catch {
      // Fallback: open mail client
      window.location.href = buildMailtoHref();
    }
  };

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-white text-black">
      {/* 1. STICKY TOP NAVIGATION BAR */}
      <header
        ref={navRef}
        className={`sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md transition-colors duration-200 ${
          scrolled ? 'border-b border-black/5' : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          {/* Left: Brand Monogram + Name */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateToPage('home');
            }}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            <BrandMonogram />
            <span className="text-lg font-black tracking-[-0.03em] text-black [-webkit-text-stroke:0.45px_#000000]">
              Omkar Dutta
            </span>
          </a>

          {/* Right: Desktop Navigation Links + Primary CTA */}
          <div className="hidden items-center gap-7 md:flex">
            <nav className="flex items-center gap-6 text-sm font-semibold text-black" aria-label="Primary">
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown('projects')}
                onMouseLeave={() =>
                  setOpenDropdown((prev) => (prev === 'projects' ? null : prev))
                }
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown(openDropdown === 'projects' ? null : 'projects')
                  }
                  aria-expanded={openDropdown === 'projects'}
                  aria-haspopup="true"
                  className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-1 text-sm font-semibold text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
                    isProjectsActive || openDropdown === 'projects'
                      ? 'border-b-2 border-black pb-0.5'
                      : 'hover:underline underline-offset-4'
                  }`}
                >
                  <span>Projects</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      openDropdown === 'projects' ? 'rotate-180' : ''
                    }`}
                    strokeWidth={2.2}
                  />
                </button>

                <div
                  aria-hidden={openDropdown !== 'projects'}
                  className={`absolute left-0 top-full z-50 pt-3 transition-all duration-200 ease-out ${
                    openDropdown === 'projects'
                      ? 'pointer-events-auto translate-y-0 opacity-100'
                      : 'pointer-events-none -translate-y-1.5 opacity-0'
                  }`}
                >
                  <div className="w-76 rounded-[20px] border border-black/10 bg-white p-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.08)]">
                    {PROJECTS.map((project) => (
                      <a
                        key={project.slug}
                        href={`/projects/${project.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToProjectDetail(project.slug);
                        }}
                        tabIndex={openDropdown === 'projects' ? 0 : -1}
                        className="block rounded-xl px-4 py-3 transition-colors duration-150 hover:bg-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-black"
                      >
                        <span className="block text-[15px] font-bold leading-snug text-black">
                          {project.dropdownTitle}
                        </span>
                        <span className="mt-0.5 block text-[13px] leading-snug text-[#6B7280]">
                          {project.dropdownSubtitle}
                        </span>
                      </a>
                    ))}

                    <a
                      href="/#orynx"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('orynx');
                      }}
                      tabIndex={openDropdown === 'projects' ? 0 : -1}
                      className="block rounded-xl px-4 py-3 transition-colors duration-150 hover:bg-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-black"
                    >
                      <span className="block text-[15px] font-bold leading-snug text-black">
                        ORYNX
                      </span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-[#6B7280]">
                        Web &amp; digital solutions initiative
                      </span>
                    </a>

                    <div className="mt-1.5 border-t border-black/10 pt-1.5">
                      <a
                        href="/projects"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToPage('projects');
                        }}
                        tabIndex={openDropdown === 'projects' ? 0 : -1}
                        className="block rounded-xl px-4 py-2.5 text-[13px] font-bold text-black transition-colors duration-150 hover:bg-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-black"
                      >
                        View all projects →
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown('content')}
                onMouseLeave={() =>
                  setOpenDropdown((prev) => (prev === 'content' ? null : prev))
                }
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown(openDropdown === 'content' ? null : 'content')
                  }
                  aria-expanded={openDropdown === 'content'}
                  aria-haspopup="true"
                  className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-1 text-sm font-semibold text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
                    activePage === 'writing' ||
                    activePage === 'resources' ||
                    openDropdown === 'content'
                      ? 'border-b-2 border-black pb-0.5'
                      : 'hover:underline underline-offset-4'
                  }`}
                >
                  <span>Content</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      openDropdown === 'content' ? 'rotate-180' : ''
                    }`}
                    strokeWidth={2.2}
                  />
                </button>

                <div
                  aria-hidden={openDropdown !== 'content'}
                  className={`absolute left-0 top-full z-50 pt-3 transition-all duration-200 ease-out ${
                    openDropdown === 'content'
                      ? 'pointer-events-auto translate-y-0 opacity-100'
                      : 'pointer-events-none -translate-y-1.5 opacity-0'
                  }`}
                >
                  <div className="w-76 rounded-[20px] border border-black/10 bg-white p-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.08)]">
                    <a
                      href="/resources"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToPage('resources');
                      }}
                      tabIndex={openDropdown === 'content' ? 0 : -1}
                      className="block rounded-xl px-4 py-3 transition-colors duration-150 hover:bg-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-black"
                    >
                      <span className="block text-[15px] font-bold leading-snug text-black">
                        Resources
                      </span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-[#6B7280]">
                        Curated notes, guides, and building resources
                      </span>
                    </a>

                    <a
                      href="/writing"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToPage('writing');
                      }}
                      tabIndex={openDropdown === 'content' ? 0 : -1}
                      className="block rounded-xl px-4 py-3 transition-colors duration-150 hover:bg-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-black"
                    >
                      <span className="block text-[15px] font-bold leading-snug text-black">
                        Writing
                      </span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-[#6B7280]">
                        Essays and reflections on philosophy, psychology, and growth
                      </span>
                    </a>

                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpenDropdown(null)}
                      tabIndex={openDropdown === 'content' ? 0 : -1}
                      className="block rounded-xl px-4 py-3 transition-colors duration-150 hover:bg-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-black"
                    >
                      <span className="block text-[15px] font-bold leading-snug text-black">
                        Instagram
                      </span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-[#6B7280]">
                        Reels, stories, and ideas (@phenomena1pablo)
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage('about');
                }}
                aria-current={activePage === 'about' ? 'page' : undefined}
                className={`shrink-0 whitespace-nowrap py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
                  activePage === 'about'
                    ? 'border-b-2 border-black pb-0.5 text-black'
                    : 'hover:underline underline-offset-4'
                }`}
              >
                About
              </a>

              <a
                href="/now"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage('now');
                }}
                aria-current={activePage === 'now' ? 'page' : undefined}
                className={`shrink-0 whitespace-nowrap py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
                  activePage === 'now'
                    ? 'underline underline-offset-4 decoration-2 text-black'
                    : 'hover:underline underline-offset-4'
                }`}
              >
                Now
              </a>

              <a
                href="/guestbook"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage('guestbook');
                }}
                aria-current={activePage === 'guestbook' ? 'page' : undefined}
                className={`shrink-0 whitespace-nowrap py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
                  activePage === 'guestbook'
                    ? 'underline underline-offset-4 decoration-2 text-black'
                    : 'hover:underline underline-offset-4'
                }`}
              >
                Guestbook
              </a>
            </nav>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="shrink-0 whitespace-nowrap rounded-md bg-black px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Work with me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-black text-black md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-black bg-white px-6 py-5 md:hidden">
            <nav className="flex flex-col gap-3 text-base font-semibold text-black" aria-label="Mobile">
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage('projects');
                }}
                aria-current={isProjectsActive ? 'page' : undefined}
                className={`py-1.5 ${
                  isProjectsActive ? 'underline underline-offset-4' : ''
                }`}
              >
                Projects
              </a>
              <a
                href="/resources"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage('resources');
                }}
                aria-current={activePage === 'resources' ? 'page' : undefined}
                className={`py-1.5 ${
                  activePage === 'resources' ? 'underline underline-offset-4' : ''
                }`}
              >
                Resources
              </a>
              <a
                href="/writing"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage('writing');
                }}
                aria-current={activePage === 'writing' ? 'page' : undefined}
                className={`py-1.5 ${
                  activePage === 'writing' ? 'underline underline-offset-4' : ''
                }`}
              >
                Writing
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1 py-1.5"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#highlights"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('highlights');
                }}
                className="py-1.5"
              >
                Highlights
              </a>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage('about');
                }}
                aria-current={activePage === 'about' ? 'page' : undefined}
                className={`py-1.5 ${
                  activePage === 'about' ? 'underline underline-offset-4' : ''
                }`}
              >
                About
              </a>
              <a
                href="/now"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage('now');
                }}
                aria-current={activePage === 'now' ? 'page' : undefined}
                className={`py-1.5 ${
                  activePage === 'now' ? 'underline underline-offset-4' : ''
                }`}
              >
                Now
              </a>
              <a
                href="/guestbook"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage('guestbook');
                }}
                aria-current={activePage === 'guestbook' ? 'page' : undefined}
                className={`py-1.5 ${
                  activePage === 'guestbook' ? 'underline underline-offset-4' : ''
                }`}
              >
                Guestbook
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="mt-2 inline-flex items-center justify-center rounded-md bg-black px-4 py-3 text-sm font-semibold text-white"
              >
                Work with me
              </a>
            </nav>
          </div>
        )}
      </header>

      {route.page === 'about' ? (
        <AboutPage />
      ) : route.page === 'projects' ? (
        <ProjectsPage onSelectProject={navigateToProjectDetail} />
      ) : route.page === 'writing' ? (
        <WritingPage />
      ) : route.page === 'resources' ? (
        <ResourcesPage />
      ) : route.page === 'now' ? (
        <NowPage
          onNavigatePage={navigateToPage}
          onScrollToContact={() => scrollToSection('contact')}
        />
      ) : route.page === 'guestbook' ? (
        <GuestbookPage />
      ) : route.page === 'project-detail' ? (
        <ProjectDetailPage
          key={route.slug}
          slug={route.slug}
          onBackToProjects={() => navigateToPage('projects')}
          onSelectProject={navigateToProjectDetail}
        />
      ) : (
        <main>
        {/* 2. HERO SECTION (2-Column Asymmetric Grid) */}
        <section className="mx-auto max-w-6xl px-6 py-14 md:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column */}
            <div className="lg:col-span-7">
              <h1
                data-reveal-hero
                className="reveal text-[2.75rem] font-black leading-[1.02] tracking-[-0.04em] text-black sm:text-[3.35rem] lg:text-[3.95rem] [text-wrap:balance]"
              >
                I build products.
                <br />
                I explore ideas.
                <br />
                I share the journey.
              </h1>

              <p
                data-reveal-hero
                className="reveal reveal-delay-100 mt-6 max-w-lg text-base font-semibold leading-relaxed text-black md:text-lg"
              >
                I&apos;m Pablo from Kolkata building digital solutions and
                writing on psychology and Indian philosophy
              </p>

              <div
                data-reveal-hero
                className="reveal reveal-delay-200 mt-8 flex flex-wrap items-center gap-4"
              >
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center whitespace-nowrap border border-black bg-black px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  Follow on Instagram
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  className="inline-flex shrink-0 items-center justify-center whitespace-nowrap border border-black bg-white px-6 py-3 text-sm font-extrabold text-black transition-colors duration-150 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  Work with me
                </a>
              </div>
            </div>

            {/* Right Column: Tall Editorial Portrait */}
            <div data-reveal-hero className="reveal reveal-delay-200 lg:col-span-5">
              {/* REPLACE WITH OMKAR DUTTA REAL PORTRAIT PHOTO */}
              <div className="aspect-[4/5] w-full overflow-hidden border-[1.5px] border-black bg-neutral-100">
                {!portraitFailed ? (
                  <img
                    src="/src/assets/images/omkar_editorial_portrait_1795770523056.jpg"
                    alt="Omkar Dutta — Phenomenal PABLO portrait"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-neutral-100 p-8 text-center">
                    <BrandMonogram />
                    <p className="mt-4 text-sm font-bold tracking-tight text-black">
                      Omkar Dutta
                    </p>
                    <p className="mt-1 text-xs text-[#525252]">
                      Phenomenal PABLO · Kolkata
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 3. FULL-WIDTH SCROLLING MARQUEE BANNER */}
        <section
          aria-label="Personal motto"
          className="w-full overflow-hidden whitespace-nowrap border-y border-black bg-black py-3.5 text-white"
        >
          <div className="animate-marquee text-xs font-bold uppercase tracking-[0.2em]">
            <span className="pr-2">{MARQUEE_SEGMENT}</span>
            <span className="pr-2" aria-hidden="true">
              {MARQUEE_SEGMENT}
            </span>
          </div>
        </section>

        {/* 4. 4-COLUMN METRICS BAR */}
        <section aria-label="Key milestones" className="w-full border-b border-black bg-white">
          <div className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
            <div data-reveal className="reveal border-b border-r border-black px-6 py-8 lg:border-b-0">
              <CountUpMetric target={15} suffix="K+" duration={1200} />
              <p className="mt-1.5 text-sm font-medium text-[#525252]">
                Instagram community
              </p>
            </div>

            <div data-reveal className="reveal reveal-delay-100 border-b border-black px-6 py-8 lg:border-b-0 lg:border-r">
              <CountUpMetric target={25} suffix="K+" duration={1300} />
              <p className="mt-1.5 text-sm font-medium text-[#525252]">
                Cross-platform audience
              </p>
            </div>

            <div data-reveal className="reveal reveal-delay-200 border-r border-black px-6 py-8">
              <CountUpMetric prefix="AIR " target={101} duration={1350} />
              <p className="mt-1.5 text-sm font-medium text-[#525252]">
                NEC Junior National Finalist
              </p>
            </div>

            <div data-reveal className="reveal reveal-delay-300 px-6 py-8">
              <CountUpMetric target={1} suffix=" Book" duration={1150} />
              <p className="mt-1.5 text-sm font-medium text-[#525252]">
                Published independent author
              </p>
            </div>
          </div>
        </section>

        {/* 5. FEATURED VENTURES & PROJECTS SECTION */}
        <section id="projects" className="scroll-mt-24 mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div data-reveal className="reveal mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#525252]">
              BUILDING
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-black md:text-4xl">
              What I&apos;m building
            </h2>
          </div>

          <div>
            {VENTURES.map((venture) => (
              <article
                key={venture.id}
                id={venture.id}
                data-reveal
                className="reveal scroll-mt-24 mb-6 border border-black border-b-[3px] bg-white p-6 md:p-8 last:mb-0"
              >
                {/* Top Rectangular Category Label */}
                <span className="mb-4 inline-block border border-black px-3 py-1 text-xs font-semibold text-black">
                  {venture.badge}
                </span>

                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                  <div className="flex max-w-2xl items-start gap-5">
                    {/* Venture Logo Slot — set logoSrc on item in VENTURES to use custom image */}
                    <div
                      aria-label={`${venture.title} logo`}
                      className="flex h-14 w-14 shrink-0 items-center justify-center bg-white sm:h-16 sm:w-16"
                    >
                      <VentureLogo venture={venture} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-extrabold tracking-tight text-black md:text-3xl">
                        {venture.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[#525252]">
                        {venture.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom-Right Solid Black Button */}
                  {venture.ctaLabel && venture.href && (
                    <div className="shrink-0">
                      {venture.external ? (
                        <a
                          href={venture.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center justify-center whitespace-nowrap bg-black px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                        >
                          {venture.ctaLabel}
                        </a>
                      ) : (
                        <a
                          href={venture.href}
                          onClick={(e) => {
                            e.preventDefault();
                            if (venture.projectSlug) {
                              navigateToProjectDetail(venture.projectSlug);
                            } else {
                              scrollToSection('contact');
                            }
                          }}
                          title={venture.comment}
                          className="inline-flex shrink-0 items-center justify-center whitespace-nowrap bg-black px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                        >
                          {venture.ctaLabel}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 6. HIGHLIGHTS & EXPERIENCE LIST */}
        <section id="highlights" className="scroll-mt-24 mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div data-reveal className="reveal mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#525252]">
              HIGHLIGHTS
            </p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-black sm:text-5xl md:text-[3.25rem]">
              What I&apos;ve done so far
            </h2>
          </div>

          <ul className="divide-y divide-black border-y border-black">
            {HIGHLIGHTS.map((item, idx) => {
              const delayClass =
                idx % 3 === 1
                  ? 'reveal-delay-100'
                  : idx % 3 === 2
                    ? 'reveal-delay-200'
                    : '';
              return (
                <li
                  key={item.id}
                  data-reveal
                  className={`reveal ${delayClass} flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6`}
                >
                  <div className="flex items-start gap-5 sm:items-center">
                    <div className="h-20 w-20 shrink-0 overflow-hidden bg-white sm:h-24 sm:w-24">
                      <HighlightThumb item={item} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold tracking-tight text-black md:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#525252]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 pl-[6.25rem] text-xs font-bold uppercase tracking-wider text-[#525252] sm:pl-0 sm:text-right">
                    {item.category}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 7. WORK WITH ME / COLLABORATE SECTION */}
        <section id="contact" className="scroll-mt-24 mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div data-reveal className="reveal mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#525252]">
              WORK WITH ME
            </p>
            <h2 className="mt-2 text-4xl font-black leading-[1.02] tracking-[-0.04em] text-black sm:text-5xl md:text-6xl lg:text-[4.25rem] [-webkit-text-stroke:0.4px_#000000]">
              Let&apos;s build something.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Card 1: Websites & Digital */}
            <div data-reveal className="reveal flex flex-col justify-between border border-black border-b-[3px] bg-white p-8">
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-black">
                  Websites &amp; Digital
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#525252] md:text-base">
                  Business websites, landing pages, and digital presence built
                  through ORYNX.
                </p>
              </div>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setProjectModalOpen(true)}
                  className="inline-flex w-full shrink-0 items-center justify-center whitespace-nowrap bg-black px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  Start a project
                </button>
              </div>
            </div>

            {/* Card 2: Speaking & Content */}
            <div data-reveal className="reveal reveal-delay-100 flex flex-col justify-between border border-black border-b-[3px] bg-white p-8">
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-black">
                  Speaking &amp; Content
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#525252] md:text-base">
                  Podcasts, youth discussions, editorial writing, and thoughtful
                  brand collaborations.
                </p>
              </div>
              <div className="mt-8">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full shrink-0 items-center justify-center whitespace-nowrap bg-black px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  Explore @phenomena1pablo
                </a>
              </div>
            </div>

            {/* Card 3: Solid Pitch-Black Inverted Card */}
            <div data-reveal className="reveal reveal-delay-200 flex flex-col justify-between border border-black bg-black p-8 text-white">
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-white">
                  Get in touch
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300 md:text-base">
                  Have an idea, project, or conversation in mind? Reach out
                  directly.
                </p>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title="Click to copy email"
                  className="group flex w-full flex-col items-start text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <span className="inline-flex items-center gap-2 break-all text-base font-bold text-white underline-offset-4 group-hover:underline">
                    <span>{EMAIL_ADDRESS}</span>
                    {copiedEmail ? (
                      <Check className="h-4 w-4 shrink-0 text-white" />
                    ) : (
                      <Copy className="h-4 w-4 shrink-0 text-neutral-400 transition-colors group-hover:text-white" />
                    )}
                  </span>
                  <span className="mt-1.5 text-xs font-medium text-neutral-400">
                    {copiedEmail ? 'Copied to clipboard' : 'Click to copy email'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 8. EDITORIAL BIO / ABOUT SECTION */}
        <section
          id="about"
          className="scroll-mt-24 border-t border-black bg-white"
        >
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
            <p
              data-reveal
              className="reveal text-[11px] font-bold uppercase tracking-[0.2em] text-[#525252]"
            >
              ABOUT
            </p>

            <div className="mt-4 max-w-3xl space-y-6 text-2xl font-medium leading-snug tracking-tight text-black md:text-3xl">
              <p data-reveal className="reveal reveal-delay-100">
                I&apos;m Omkar Dutta an independent builder, writer, and content
                creator from Kolkata exploring the intersection of technology,
                psychology, and entrepreneurship.
              </p>
              <p data-reveal className="reveal reveal-delay-200">
                Beyond building digital products, I spend my time studying Indian
                philosophy, the Bhagavad Gita, and human behaviour working to
                bridge timeless wisdom with modern execution.
              </p>
            </div>

            <div data-reveal className="reveal reveal-delay-300 mt-8">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-base font-bold text-black underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
              >
                <span>Connect on Instagram</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      )}

      {/* 9. SOLID BLACK FOOTER */}
      <footer className="bg-black px-6 py-16 text-white">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-12 md:flex-row">
          {/* Left Side */}
          <div data-reveal className="reveal max-w-xs">
            <div className="flex items-center gap-2.5">
              <BrandMonogram inverted />
              <span className="text-lg font-extrabold tracking-tight text-white">
                Phenomenal PABLO
              </span>
            </div>
            <p className="mt-3 text-sm text-neutral-400">
              Eternal Wisdom, Modern Voice.
            </p>
            <p className="mt-6 text-xs text-neutral-500">
              © 2026 Omkar Dutta. Kolkata, India.
            </p>
          </div>

          {/* Right Side: 3 Clean Vertical Link Columns */}
          <div
            data-reveal
            className="reveal reveal-delay-100 grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-14"
          >
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                EXPLORE
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-white">
                <li>
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPage('home');
                    }}
                    className={
                      activePage === 'home'
                        ? 'underline underline-offset-4 hover:text-neutral-300'
                        : 'hover:underline underline-offset-4 hover:text-neutral-300'
                    }
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/about"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPage('about');
                    }}
                    className={
                      activePage === 'about'
                        ? 'underline underline-offset-4 hover:text-neutral-300'
                        : 'hover:underline underline-offset-4 hover:text-neutral-300'
                    }
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="/projects"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPage('projects');
                    }}
                    className={
                      isProjectsActive
                        ? 'underline underline-offset-4 hover:text-neutral-300'
                        : 'hover:underline underline-offset-4 hover:text-neutral-300'
                    }
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href="/writing"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPage('writing');
                    }}
                    className={
                      activePage === 'writing'
                        ? 'underline underline-offset-4 hover:text-neutral-300'
                        : 'hover:underline underline-offset-4 hover:text-neutral-300'
                    }
                  >
                    Writing
                  </a>
                </li>
                <li>
                  <a
                    href="/resources"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPage('resources');
                    }}
                    className={
                      activePage === 'resources'
                        ? 'underline underline-offset-4 hover:text-neutral-300'
                        : 'hover:underline underline-offset-4 hover:text-neutral-300'
                    }
                  >
                    Resources
                  </a>
                </li>
                <li>
                  <a
                    href="/now"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPage('now');
                    }}
                    className={
                      activePage === 'now'
                        ? 'underline underline-offset-4 hover:text-neutral-300'
                        : 'hover:underline underline-offset-4 hover:text-neutral-300'
                    }
                  >
                    Now
                  </a>
                </li>
                <li>
                  <a
                    href="/guestbook"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPage('guestbook');
                    }}
                    className={
                      activePage === 'guestbook'
                        ? 'underline underline-offset-4 hover:text-neutral-300'
                        : 'hover:underline underline-offset-4 hover:text-neutral-300'
                    }
                  >
                    Guestbook
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                FOLLOW
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-white">
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    <span>Instagram (@phenomena1pablo)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={YOUTUBE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    <span>YouTube</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                WORK
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-white">
                <li>
                  <a
                    href="#orynx"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('orynx');
                    }}
                    className="hover:underline underline-offset-4"
                  >
                    ORYNX
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('contact');
                    }}
                    className="hover:underline underline-offset-4"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

      {/* MINIMAL PROJECT INQUIRY MODAL */}
      {projectModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setProjectModalOpen(false);
            }
          }}
        >
          <div className="w-full max-w-lg border border-black border-b-[3px] bg-white p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#525252]">
                  ORYNX DIGITAL SOLUTIONS
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-2xl font-extrabold tracking-tight text-black"
                >
                  Start a project
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setProjectModalOpen(false)}
                aria-label="Close modal"
                className="flex h-9 w-9 items-center justify-center border border-black text-black hover:bg-black hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-xs font-bold uppercase tracking-wider text-black"
                >
                  Your Name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={inquiryName}
                  onChange={(e) => setInquiryName(e.target.value)}
                  placeholder="Your name or organization"
                  className="mt-1.5 w-full border border-black bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:outline-2 focus:outline-black"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-scope"
                  className="block text-xs font-bold uppercase tracking-wider text-black"
                >
                  Project Type
                </label>
                <select
                  id="inquiry-scope"
                  value={inquiryScope}
                  onChange={(e) => setInquiryScope(e.target.value)}
                  className="mt-1.5 w-full border border-black bg-white px-3.5 py-2.5 text-sm text-black focus:outline-2 focus:outline-black"
                >
                  <option value="Business Website / ORYNX">
                    Business Website / ORYNX
                  </option>
                  <option value="Landing Page & UI/UX">
                    Landing Page &amp; UI/UX
                  </option>
                  <option value="Speaking / Podcast / Collaboration">
                    Speaking / Podcast / Collaboration
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-bold uppercase tracking-wider text-black"
                >
                  Brief Summary
                </label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  placeholder="What are you building and what timeline do you have in mind?"
                  className="mt-1.5 w-full border border-black bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:outline-2 focus:outline-black"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={buildMailtoHref()}
                className="inline-flex flex-1 items-center justify-center bg-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
              >
                Send via Email
              </a>
              <button
                type="button"
                onClick={handleCopyInquiry}
                className="inline-flex flex-1 items-center justify-center gap-2 border border-black bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
              >
                {copiedInquiry ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Copied Brief</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Brief</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
