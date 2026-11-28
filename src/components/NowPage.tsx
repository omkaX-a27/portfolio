/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Ban,
  Briefcase,
  Check,
  Circle,
  Clock,
  Compass,
  GraduationCap,
  Hammer,
  Smartphone,
  Target,
  Trophy,
  Wrench,
  X,
} from 'lucide-react';

const INSTAGRAM_URL = 'https://instagram.com/phenomena1pablo';
const SUBSTACK_PROFILE_URL = 'https://substack.com/@omkardutta';

interface NowPageProps {
  onNavigatePage: (page: 'projects' | 'writing' | 'resources' | 'about') => void;
  onScrollToContact: () => void;
}

const BUILDING_STATUS_ROWS = [
  {
    id: 'book',
    label: 'Phenomenal PABLO: My Journey, My Lessons',
    status: 'PUBLISHED',
    icon: 'check' as const,
  },
  {
    id: 'orynx-sites',
    label: 'Orynx & client sites (incl. SSGMS)',
    status: 'ACTIVE',
    icon: 'active' as const,
  },
  {
    id: 'd0xa-ai',
    label: 'D0XA AI concept & workflows',
    status: 'IN PROGRESS',
    icon: 'progress' as const,
  },
  {
    id: 'youtube-portfolio',
    label: 'YouTube storytelling & portfolio',
    status: 'BUILDING',
    icon: 'building' as const,
  },
];

const CURRENTLY_FOCUSED_ON = [
  'Class 10 board examination preparation',
  'Developing Orynx and acquiring clients',
  'Exploring D0XA AI',
  'Growing Phenomenal PABLO',
  'Building a personal website and portfolio',
  'Writing and publishing books (incl. The Mind Is Not Yours & Savage Monk)',
  'Developing YouTube storytelling content',
];

const MILESTONES = [
  {
    label: 'INITIATIVE',
    text: 'IIT Bombay E-Cell Campus Ambassador',
  },
  {
    label: 'NATIONAL',
    text: 'NEC Junior finalist (reported AIR 101)',
  },
  {
    label: 'SPEAKING',
    text: "Miro Canvas'26 Speakers Session",
  },
  {
    label: 'MEDIA',
    text: 'Red FM Bangla feature & international school magazine features',
  },
  {
    label: 'PODCASTS',
    text: 'Multiple national and international podcast appearances',
  },
  {
    label: 'RESEARCH',
    text: '130 youth survey responses collected in seven days',
  },
];

const LONG_TERM_AMBITIONS = [
  'Successful tech businesses',
  'Internationally recognised author',
  'Entrepreneurship',
  'Acting & filmmaking',
  'Youth empowerment',
];

const NOT_DOING_RIGHT_NOW = [
  {
    title: 'VibeLink.',
    detail:
      'Earlier social media startup experiment; discontinued due to resource constraints.',
  },
  {
    title: 'Treating unverified past numbers as live stats.',
    detail:
      'All audience and business figures are clearly marked as previously reported.',
  },
];

export default function NowPage({
  onNavigatePage,
  onScrollToContact,
}: NowPageProps) {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 pt-14 md:pt-20">
        {/* 2. PAGE HEADER & LAST UPDATED PILL */}
        <div>
          <p
            data-reveal-hero
            className="reveal mb-2 text-xs font-bold uppercase tracking-widest text-black"
          >
            NOW
          </p>
          <h1
            data-reveal-hero
            className="reveal reveal-delay-100 mb-4 text-6xl font-black tracking-tight text-black md:text-7xl"
          >
            What I&apos;m doing now.
          </h1>
          <p
            data-reveal-hero
            className="reveal reveal-delay-200 mb-6 max-w-2xl text-xl font-medium leading-snug text-black md:text-2xl"
          >
            I&apos;m Omkar Dutta (Phenomenal PABLO) — a 15-year-old student
            entrepreneur, creator, and author in Kolkata building across tech,
            writing, and philosophy. Here&apos;s what has my focus in November
            2026.
          </p>

          <div data-reveal-hero className="reveal reveal-delay-300 mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-black px-4 py-1.5 text-sm font-semibold text-black">
              <span
                className="h-2 w-2 rounded-full bg-black"
                aria-hidden="true"
              />
              <span>Last updated: November 2026</span>
            </span>
          </div>
        </div>

        {/* 3. 2×2 FEATURED FOCUS GRID */}
        <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Top-Left Card: BUILDING */}
          <article
            data-reveal
            className="reveal flex flex-col justify-between border-[1.5px] border-black bg-white p-7 md:p-8"
          >
            <div>
              <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black">
                <Hammer className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>BUILDING</span>
              </div>

              <h2 className="mb-3 text-3xl font-black tracking-tight text-black">
                D0XA AI &amp; Orynx.
              </h2>

              <p className="mb-6 text-sm font-medium leading-relaxed text-neutral-700 md:text-base">
                Student-focused gamified productivity startup concept (D0XA AI)
                alongside Orynx — building websites that actually work,
                including client work like SSGMS.
              </p>

              <ul className="mb-6 divide-y divide-neutral-200 border-y border-neutral-200">
                {BUILDING_STATUS_ROWS.map((row) => (
                  <li
                    key={row.id}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span className="flex items-center gap-2.5 font-bold text-black">
                      {row.icon === 'check' ? (
                        <Check
                          className="h-4 w-4 shrink-0 text-black"
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                      ) : row.icon === 'active' ? (
                        <Circle
                          className="h-3.5 w-3.5 shrink-0 fill-black text-black"
                          aria-hidden="true"
                        />
                      ) : row.icon === 'progress' ? (
                        <Clock
                          className="h-4 w-4 shrink-0 text-black"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      ) : (
                        <Wrench
                          className="h-4 w-4 shrink-0 text-black"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      )}
                      <span>{row.label}</span>
                    </span>
                    <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-neutral-600">
                      {row.status}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mb-7 flex flex-wrap gap-2">
                <span className="rounded-full border border-black px-3 py-1 text-xs font-semibold text-black">
                  Websites that actually work
                </span>
                <span className="rounded-full border border-black px-3 py-1 text-xs font-semibold text-black">
                  ₹12K+ web project
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 border-t border-neutral-200 pt-5">
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('projects');
                }}
                className="text-sm font-extrabold text-black underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
              >
                See projects →
              </a>
              <a
                href="/writing"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('writing');
                }}
                className="text-sm font-extrabold text-black underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
              >
                Read writing →
              </a>
            </div>
          </article>

          {/* Top-Right Card: POSTING */}
          <article
            data-reveal
            className="reveal reveal-delay-100 flex flex-col justify-between border-[1.5px] border-black bg-white p-7 md:p-8"
          >
            <div>
              <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black">
                <Smartphone
                  className="h-4 w-4"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>POSTING</span>
              </div>

              <h2 className="mb-3 text-3xl font-black tracking-tight text-black">
                Eternal Wisdom, Modern Voice.
              </h2>

              <p className="mb-6 text-sm font-medium leading-relaxed text-neutral-700 md:text-base">
                Sharing psychology, self-development, philosophy, and
                storytelling — bridging modern communication with ancient Indian
                wisdom.
              </p>

              <div className="mb-7 flex flex-wrap gap-2">
                <span className="rounded-full border border-black px-3 py-1 text-xs font-semibold text-black">
                  15K+ historical IG
                </span>
                <span className="rounded-full border border-black px-3 py-1 text-xs font-semibold text-black">
                  20K–25K+ reported reach
                </span>
                <span className="rounded-full border border-black px-3 py-1 text-xs font-semibold text-black">
                  125 original IG videos
                </span>
              </div>
            </div>

            <div className="border-t border-neutral-200 pt-5">
              <a
                href="/resources"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('resources');
                }}
                className="text-sm font-extrabold text-black underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
              >
                Visit resources &amp; writing →
              </a>
            </div>
          </article>

          {/* Bottom-Left Card: WORKING */}
          <article
            data-reveal
            className="reveal flex flex-col justify-between border-[1.5px] border-black bg-white p-7 md:p-8"
          >
            <div>
              <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black">
                <Briefcase
                  className="h-4 w-4"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>WORKING</span>
              </div>

              <h2 className="mb-3 text-3xl font-black tracking-tight text-black">
                Orynx &amp; digital services.
              </h2>

              <p className="mb-7 text-sm font-medium leading-relaxed text-neutral-700 md:text-base">
                Developing Orynx, acquiring website clients, and sharing
                practical ideas across talks, podcasts, and writing.
              </p>
            </div>

            <div className="border-t border-neutral-200 pt-5">
              <a
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToContact();
                }}
                className="text-sm font-extrabold text-black underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
              >
                Work with me →
              </a>
            </div>
          </article>

          {/* Bottom-Right Card: SCHOOL */}
          <article
            data-reveal
            className="reveal reveal-delay-100 flex flex-col justify-between border-[1.5px] border-black bg-white p-7 md:p-8"
          >
            <div>
              <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black">
                <GraduationCap
                  className="h-4 w-4"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>SCHOOL</span>
              </div>

              <h2 className="mb-3 text-3xl font-black tracking-tight text-black">
                Class 10 (CBSE).
              </h2>

              <p className="text-sm font-medium leading-relaxed text-neutral-700 md:text-base">
                Preparing for Class 10 board examinations in Kolkata while
                balancing building, writing, and long-term ambitions.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* 4. FULL-WIDTH HORIZONTAL DIVIDER + "CURRENTLY FOCUSED ON" */}
      <section className="w-full border-t border-black pt-14">
        <div className="mx-auto max-w-6xl px-6">
          <div data-reveal className="reveal mb-8 flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-black bg-white">
              <Target className="h-5 w-5 text-black" strokeWidth={2} aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-black md:text-4xl">
              Currently focused on
            </h2>
          </div>

          <ul className="mb-16 divide-y divide-black border-t border-b border-black">
            {CURRENTLY_FOCUSED_ON.map((item, idx) => {
              const delayClass =
                idx % 3 === 1
                  ? 'reveal-delay-100'
                  : idx % 3 === 2
                    ? 'reveal-delay-200'
                    : '';
              return (
                <li
                  key={item}
                  data-reveal
                  className={`reveal ${delayClass} flex items-center gap-4 py-4 text-base font-bold text-black md:text-lg`}
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-black"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 5. FULL-WIDTH HORIZONTAL DIVIDER + "MILESTONES & HIGHLIGHTS" */}
      <section className="w-full border-t border-black pt-14">
        <div className="mx-auto max-w-6xl px-6">
          <div data-reveal className="reveal mb-8 flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-black bg-white">
              <Trophy className="h-5 w-5 text-black" strokeWidth={2} aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-black md:text-4xl">
              Milestones &amp; highlights
            </h2>
          </div>

          <ul className="mb-16 divide-y divide-black border-t border-b border-black">
            {MILESTONES.map((item, idx) => {
              const delayClass =
                idx % 3 === 1
                  ? 'reveal-delay-100'
                  : idx % 3 === 2
                    ? 'reveal-delay-200'
                    : '';
              return (
                <li
                  key={item.label}
                  data-reveal
                  className={`reveal ${delayClass} flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:gap-8`}
                >
                  <span className="w-28 shrink-0 text-xs font-extrabold uppercase tracking-widest text-black">
                    {item.label}
                  </span>
                  <span className="flex items-center gap-3 text-base font-medium text-neutral-900 md:text-lg">
                    <span className="font-bold text-black" aria-hidden="true">
                      ✓
                    </span>
                    <span>{item.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 6. FULL-WIDTH HORIZONTAL DIVIDER + "LONG-TERM AMBITIONS" & "NOT DOING RIGHT NOW" */}
      <section className="w-full border-t border-black pt-14">
        <div className="mx-auto max-w-6xl px-6">
          <div data-reveal className="reveal mb-8 flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-black bg-white">
              <Compass className="h-5 w-5 text-black" strokeWidth={2} aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-black md:text-4xl">
              Long-term ambitions
            </h2>
          </div>

          <div data-reveal className="reveal flex flex-wrap gap-3">
            {LONG_TERM_AMBITIONS.map((ambition) => (
              <span
                key={ambition}
                className="rounded-full border-[1.5px] border-black px-4 py-1.5 text-sm font-bold text-black"
              >
                {ambition}
              </span>
            ))}
          </div>

          <hr className="my-14 border-t border-black" />

          <div data-reveal className="reveal mb-8 flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-black bg-white">
              <Ban className="h-5 w-5 text-black" strokeWidth={2} aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-black md:text-4xl">
              Not doing right now
            </h2>
          </div>

          <ul className="mb-16 space-y-5">
            {NOT_DOING_RIGHT_NOW.map((item, idx) => (
              <li
                key={item.title}
                data-reveal
                className={`reveal ${idx === 1 ? 'reveal-delay-100' : ''} flex items-start gap-3 text-base md:text-lg`}
              >
                <X
                  className="mt-1 h-4 w-4 shrink-0 text-black"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <div>
                  <span className="font-extrabold text-black">{item.title}</span>{' '}
                  <span className="font-medium text-neutral-700">
                    {item.detail}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. FULL-WIDTH HORIZONTAL DIVIDER + "WANT TO FOLLOW ALONG?" BOX */}
      <section className="w-full border-t border-black pt-14 pb-4">
        <div className="mx-auto max-w-6xl px-6">
          <div
            data-reveal
            className="reveal mb-20 border-[1.5px] border-black bg-white p-8 md:p-12"
          >
            <h2 className="mb-6 text-3xl font-black tracking-tight text-black md:text-5xl">
              Want to follow along?
            </h2>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-black px-6 py-3.5 text-sm font-bold text-white transition hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                Follow on Instagram ↗
              </a>

              <a
                href={SUBSTACK_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-[1.5px] border-black bg-white px-6 py-3.5 text-sm font-bold text-black transition hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                Read on Substack ↗
              </a>

              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('projects');
                }}
                className="inline-flex items-center gap-2 border-[1.5px] border-black bg-white px-6 py-3.5 text-sm font-bold text-black transition hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                Explore Projects →
              </a>

              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('about');
                }}
                className="inline-flex items-center gap-2 border-[1.5px] border-black bg-white px-6 py-3.5 text-sm font-bold text-black transition hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                About Me →
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
