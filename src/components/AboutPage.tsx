/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';

interface LogEntry {
  id: string;
  dateLabel: string;
  description: string;
}

const LOG_ENTRIES: LogEntry[] = [
  {
    id: 'log-pablo-community',
    dateLabel: '01.01.26',
    description:
      'Builds Phenomenal PABLO into a 25K+ cross-platform community (15K+ on Instagram).',
  },
  {
    id: 'log-orynx',
    dateLabel: '2025',
    description:
      'Founds ORYNX, a web and digital solutions initiative building websites for businesses and organisations.',
  },
  {
    id: 'log-d0xa',
    dateLabel: '12.06.26',
    description:
      'Begins developing D0XA, an emerging product concept exploring gamified digital tools.',
  },
  {
    id: 'log-book',
    dateLabel: '30.09.25',
    description:
      'Publishes independent book — "Phenomenal PABLO: My Journey, My Lessons."',
  },
  {
    id: 'log-nec',
    dateLabel: '10.2026',
    description:
      'Achieves AIR 101 (National Finalist) at NEC Junior among ~3,500 participating school teams.',
  },
  {
    id: 'log-ecell',
    dateLabel: '2026',
    description:
      'Participates in the IIT Bombay E-Cell Campus Ambassador initiative.',
  },
  {
    id: 'log-media',
    dateLabel: '[Verify Date]',
    description:
      'Featured and mentioned across media platforms including WowNews24x7 and Red FM Bangla.',
  },
  {
    id: 'log-civic',
    dateLabel: '[Verify Date]',
    description:
      'Contributes to Democracy Observatory initiatives and a youth political survey with former IAS officer Debasish Sen.',
  },
  {
    id: 'log-podcasts',
    dateLabel: '[Verify Date]',
    description:
      'Participates in podcast appearances and has writing featured in international school publications.',
  },
  {
    id: 'log-kolkata',
    dateLabel: 'Kolkata',
    description:
      'Omkar Dutta begins exploring philosophy, storytelling, and building from scratch.',
  },
];

export default function AboutPage() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <main>
      {/* 2. HERO BIO SECTION (2-Column Asymmetric Grid — Image Left, Biography Right) */}
      <section className="mx-auto max-w-6xl px-6 pt-14 pb-8 md:pt-20">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column (~40% width) */}
          <div data-reveal-hero className="reveal lg:col-span-5">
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
                  <span className="text-sm font-extrabold tracking-tight text-black">
                    Omkar Dutta
                  </span>
                  <span className="mt-1 text-xs text-[#525252]">
                    Phenomenal PABLO · Kolkata
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column (~60% width) */}
          <div className="lg:col-span-7">
            <h1
              data-reveal-hero
              className="reveal mb-6 max-w-lg text-5xl font-extrabold leading-[1.04] tracking-tight text-black md:text-6xl [text-wrap:balance]"
            >
              Who is
              <br />
              Omkar Dutta?
            </h1>

            <div className="space-y-5 text-base leading-relaxed text-neutral-800 md:text-lg">
              <p data-reveal-hero className="reveal reveal-delay-100">
                Hi, I&apos;m Omkar Dutta — publicly known as Phenomenal PABLO.
                I&apos;m an independent entrepreneur, content creator, author,
                and builder based in Kolkata, India.
              </p>

              <p data-reveal-hero className="reveal reveal-delay-200">
                I&apos;m the founder of ORYNX, a web and digital solutions
                initiative focused on building websites that actually work —
                solving real problems for businesses and organisations through
                clean UI/UX and modern development workflows.
              </p>

              <p data-reveal-hero className="reveal reveal-delay-300">
                I&apos;m a creator and writer exploring psychology, human
                behaviour, entrepreneurship, and personal growth. Under
                Phenomenal PABLO, I&apos;ve built an audience of 15K+ on
                Instagram and 25K+ across platforms, and published my book,
                &apos;Phenomenal PABLO: My Journey, My Lessons.&apos;
              </p>

              <p data-reveal className="reveal">
                Beyond building and creating, I spend my time studying Indian
                philosophy, Sanskrit, the Bhagavad Gita, and Vedic and Buddhist
                traditions — working to bridge timeless wisdom with modern
                thinking and technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CHRONOLOGICAL MILESTONE LOG ("THE LOG" SECTION) */}
      <section className="mx-auto mt-24 mb-24 max-w-6xl px-6">
        <div data-reveal className="reveal">
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-black">
            THE LOG
          </p>
          <h2 className="mb-10 text-4xl font-extrabold tracking-tight text-black md:text-5xl">
            Everything so far.
          </h2>
        </div>

        <ul className="divide-y divide-black border-t border-b border-black">
          {LOG_ENTRIES.map((entry, idx) => {
            const delayClass =
              idx % 3 === 1
                ? 'reveal-delay-100'
                : idx % 3 === 2
                  ? 'reveal-delay-200'
                  : '';
            return (
              <li
                key={entry.id}
                data-reveal
                className={`reveal ${delayClass} flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-12`}
              >
                <span className="w-36 shrink-0 font-bold tabular-nums text-black">
                  {entry.dateLabel}
                </span>
                <span className="font-normal text-neutral-900">
                  {entry.description}
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
