/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useId } from 'react';

export type StickerStampId =
  | 'embroidered-heart'
  | 'gingham-heart'
  | 'wire-heart'
  | 'gold-star'
  | 'yellow-button-star'
  | 'denim-star'
  | 'orange-kitten'
  | 'bunny-scarf'
  | 'frog-headphones'
  | 'tada-guy'
  | 'funny-cat'
  | 'googly-eyes';

export interface StickerStampMeta {
  id: StickerStampId;
  label: string;
  rowLabel: string;
}

export const STICKER_STAMPS: StickerStampMeta[] = [
  // Row 1 — Craft & Heart Stickers
  {
    id: 'embroidered-heart',
    label: 'Embroidered Heart',
    rowLabel: 'Craft & Heart',
  },
  {
    id: 'gingham-heart',
    label: 'Gingham Heart',
    rowLabel: 'Craft & Heart',
  },
  {
    id: 'wire-heart',
    label: 'Wire Heart Clip',
    rowLabel: 'Craft & Heart',
  },
  // Row 2 — Tactile Star Stickers
  {
    id: 'gold-star',
    label: 'Gold Metal Star',
    rowLabel: 'Tactile Stars',
  },
  {
    id: 'yellow-button-star',
    label: 'Yellow Star Button',
    rowLabel: 'Tactile Stars',
  },
  {
    id: 'denim-star',
    label: 'Denim Star Patch',
    rowLabel: 'Tactile Stars',
  },
  // Row 3 — Cute Character Stickers
  {
    id: 'orange-kitten',
    label: 'Standing Kitten',
    rowLabel: 'Cute Characters',
  },
  {
    id: 'bunny-scarf',
    label: 'Plush Bunny',
    rowLabel: 'Cute Characters',
  },
  {
    id: 'frog-headphones',
    label: 'Headphone Frog',
    rowLabel: 'Cute Characters',
  },
  // Row 4 — Meme & Googly Stickers
  {
    id: 'tada-guy',
    label: 'Tada Presenter',
    rowLabel: 'Meme & Googly',
  },
  {
    id: 'funny-cat',
    label: 'Close-Up Cat',
    rowLabel: 'Meme & Googly',
  },
  {
    id: 'googly-eyes',
    label: 'Googly Eyes',
    rowLabel: 'Meme & Googly',
  },
];

function resolveStickerId(id: string): StickerStampId {
  const valid = STICKER_STAMPS.find((s) => s.id === id);
  if (valid) return valid.id;
  switch (id) {
    case 'heart':
      return 'embroidered-heart';
    case 'star':
      return 'gold-star';
    case 'cat':
      return 'orange-kitten';
    case 'flower':
      return 'yellow-button-star';
    case 'smiley':
      return 'googly-eyes';
    case 'sparkle':
      return 'denim-star';
    case 'book':
    case 'coffee':
      return 'bunny-scarf';
    default:
      return 'gold-star';
  }
}

export function StickerIllustration({
  id,
  className = 'h-14 w-14',
}: {
  id: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const resolved = resolveStickerId(id);

  const sharedClass = `${className} drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)] select-none`;

  switch (resolved) {
    case 'embroidered-heart':
      return (
        /* OPTIONAL: REPLACE WITH TRANSPARENT PNG STICKER ASSET */
        <svg viewBox="0 0 80 80" className={sharedClass} fill="none" aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-fab`} cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#DC2626" />
              <stop offset="100%" stopColor="#991B1B" />
            </radialGradient>
            <pattern id={`${uid}-weave`} width="4" height="4" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="0.8" fill="#7F1D1D" fillOpacity="0.45" />
            </pattern>
          </defs>
          {/* Die-cut white sticker backing */}
          <path
            d="M40 69S11 50.8 11 29.8C11 19 19.3 11 28.8 11c5.2 0 9.1 2.4 11.2 5.4 2.1-3 6-5.4 11.2-5.4C60.7 11 69 19 69 29.8 69 50.8 40 69 40 69Z"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinejoin="round"
            fill={`url(#${uid}-fab)`}
          />
          {/* Satin stitched crimson border */}
          <path
            d="M40 67.5S12.5 50 12.5 30C12.5 20.2 20 12.5 28.8 12.5c5.1 0 8.9 2.4 11.2 5.6 2.3-3.2 6.1-5.6 11.2-5.6C60 12.5 67.5 20.2 67.5 30 67.5 50 40 67.5 40 67.5Z"
            fill={`url(#${uid}-fab)`}
            stroke="#B91C1C"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path
            d="M40 62S17.5 46.8 17.5 30.2c0-7.2 5.3-12.5 11.5-12.5 4.4 0 8.1 2.4 11 6.2 2.9-3.8 6.6-6.2 11-6.2 6.2 0 11.5 5.3 11.5 12.5C62.5 46.8 40 62 40 62Z"
            fill={`url(#${uid}-weave)`}
            stroke="#EF4444"
            strokeWidth="1.2"
            strokeDasharray="2.5 2"
          />
        </svg>
      );

    case 'gingham-heart':
      return (
        /* OPTIONAL: REPLACE WITH TRANSPARENT PNG STICKER ASSET */
        <svg viewBox="0 0 80 80" className={sharedClass} fill="none" aria-hidden="true">
          <defs>
            <pattern id={`${uid}-gingham`} width="10" height="10" patternUnits="userSpaceOnUse">
              <rect width="10" height="10" fill="#FFFFFF" />
              <rect width="5" height="10" fill="#DC2626" fillOpacity="0.45" />
              <rect width="10" height="5" fill="#DC2626" fillOpacity="0.45" />
              <rect width="5" height="5" fill="#B91C1C" fillOpacity="0.7" />
            </pattern>
          </defs>
          <g transform="rotate(-8 40 40)">
            {/* Die-cut outline */}
            <path
              d="M40 69S11 50.5 11 29.5C11 18.8 19.4 11 29 11c5.2 0 9 2.5 11 5.6 2-3.1 5.8-5.6 11-5.6 9.6 0 18 7.8 18 18.5C69 50.5 40 69 40 69Z"
              stroke="#FFFFFF"
              strokeWidth="5"
              strokeLinejoin="round"
              fill="#DC2626"
            />
            {/* Red frame */}
            <path
              d="M40 67.5S12.5 49.8 12.5 29.8c0-9.6 7.5-17 16.5-17 5 0 8.8 2.4 11 5.6 2.2-3.2 6-5.6 11-5.6 9 0 16.5 7.4 16.5 17 0 20-27.5 37.7-27.5 37.7Z"
              fill="#CE1B28"
            />
            {/* Gingham inset */}
            <path
              d="M40 57.5S20.5 44.2 20.5 30.2c0-5.8 4.4-10.2 9.8-10.2 4 0 7.4 2.2 9.7 5.6 2.3-3.4 5.7-5.6 9.7-5.6 5.4 0 9.8 4.4 9.8 10.2 0 14-19.5 27.3-19.5 27.3Z"
              fill={`url(#${uid}-gingham)`}
              stroke="#FCA5A5"
              strokeWidth="0.8"
            />
          </g>
        </svg>
      );

    case 'wire-heart':
      return (
        /* OPTIONAL: REPLACE WITH TRANSPARENT PNG STICKER ASSET */
        <svg viewBox="0 0 80 80" className={sharedClass} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-metal`} x1="10%" y1="10%" x2="90%" y2="90%">
              <stop offset="0%" stopColor="#E5E7EB" />
              <stop offset="35%" stopColor="#6B7280" />
              <stop offset="65%" stopColor="#F9FAFB" />
              <stop offset="100%" stopColor="#4B5563" />
            </linearGradient>
          </defs>
          {/* Subtle white die-cut glow */}
          <path
            d="M21 43L40 64l24-21c6-6 6-16 0-22-5.5-5.5-14.5-5-20 1-5.5-6-14.5-6.5-20-1-6 6-6 16 0 22l16 14 17-15c4-4 4-10.5 0-14.5-3.8-3.8-10-3.5-13.8.5l-3.2 3.4-3.2-3.4c-3.8-4-10-4.3-13.8-.5-4 4-4 10.5 0 14.5"
            stroke="#FFFFFF"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 43L40 64l24-21c6-6 6-16 0-22-5.5-5.5-14.5-5-20 1-5.5-6-14.5-6.5-20-1-6 6-6 16 0 22l16 14 17-15c4-4 4-10.5 0-14.5-3.8-3.8-10-3.5-13.8.5l-3.2 3.4-3.2-3.4c-3.8-4-10-4.3-13.8-.5-4 4-4 10.5 0 14.5"
            stroke={`url(#${uid}-metal)`}
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22 42L40 62l23-20"
            stroke="#FFFFFF"
            strokeOpacity="0.65"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'gold-star':
      return (
        /* OPTIONAL: REPLACE WITH TRANSPARENT PNG STICKER ASSET */
        <svg viewBox="0 0 80 80" className={sharedClass} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-gold`} x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="35%" stopColor="#EAB308" />
              <stop offset="68%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#A16207" />
            </linearGradient>
          </defs>
          <path
            d="M40 9l8.8 18.8 20.6 2.8-15 14.4 3.7 20.4L40 55.6 21.9 65.4l3.7-20.4-15-14.4 20.6-2.8L40 9Z"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinejoin="round"
            fill={`url(#${uid}-gold)`}
          />
          <path
            d="M40 11l8.2 17.5 19.3 2.6-14 13.5 3.4 19L40 54.4 23.1 63.6l3.4-19-14-13.5 19.3-2.6L40 11Z"
            fill={`url(#${uid}-gold)`}
            stroke="#CA8A04"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Brushed metallic bevel facets */}
          <path d="M40 11v29l17 23.6" stroke="#FEF9C3" strokeOpacity="0.55" strokeWidth="1.2" />
          <path d="M40 40L12.5 31.1" stroke="#FEF9C3" strokeOpacity="0.45" strokeWidth="1" />
        </svg>
      );

    case 'yellow-button-star':
      return (
        /* OPTIONAL: REPLACE WITH TRANSPARENT PNG STICKER ASSET */
        <svg viewBox="0 0 80 80" className={sharedClass} fill="none" aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-btn`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="70%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#EAB308" />
            </radialGradient>
          </defs>
          <path
            d="M40 11c3.2 0 5.5 9.2 8.2 11.2 2.8 2 12 1.2 13 4.3 1 3-6.2 8.8-7.2 12-1 3.2 3.2 11.5.6 13.5-2.6 2-10.5-3.4-14.6-3.4-4.1 0-12 5.4-14.6 3.4-2.6-2 1.6-10.3.6-13.5-1-3.2-8.2-9-7.2-12 1-3.1 10.2-2.3 13-4.3 2.7-2 5-11.2 8.2-11.2Z"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinejoin="round"
            fill={`url(#${uid}-btn)`}
          />
          <path
            d="M40 12.5c3 0 5.2 8.8 7.8 10.8 2.6 1.9 11.4 1.1 12.3 4 1 2.9-5.8 8.4-6.8 11.4-.9 3 3 10.9.5 12.8-2.4 1.9-10-3.2-13.8-3.2-3.8 0-11.4 5.1-13.8 3.2-2.5-1.9 1.4-9.8.5-12.8-1-3-7.8-8.5-6.8-11.4.9-2.9 9.7-2.1 12.3-4 2.6-2 4.8-10.8 7.8-10.8Z"
            fill={`url(#${uid}-btn)`}
            stroke="#CA8A04"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          {/* Inner recessed dish */}
          <circle cx="40" cy="39" r="11.5" fill="#FEFCE8" fillOpacity="0.7" stroke="#CA8A04" strokeOpacity="0.25" strokeWidth="1" />
          {/* 4 sewing holes */}
          <circle cx="36" cy="35" r="2.1" fill="#854D0E" />
          <circle cx="44" cy="35" r="2.1" fill="#854D0E" />
          <circle cx="36" cy="43" r="2.1" fill="#854D0E" />
          <circle cx="44" cy="43" r="2.1" fill="#854D0E" />
        </svg>
      );

    case 'denim-star':
      return (
        /* OPTIONAL: REPLACE WITH TRANSPARENT PNG STICKER ASSET */
        <svg viewBox="0 0 80 80" className={sharedClass} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-denim`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="55%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
            <pattern id={`${uid}-twill`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <line x1="0" y1="0" x2="0" y2="5" stroke="#1E3A8A" strokeOpacity="0.35" strokeWidth="1.5" />
            </pattern>
          </defs>
          <path
            d="M40 9l8.8 18.8 20.6 2.8-15 14.4 3.7 20.4L40 55.6 21.9 65.4l3.7-20.4-15-14.4 20.6-2.8L40 9Z"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinejoin="round"
            fill={`url(#${uid}-denim)`}
          />
          <path
            d="M40 11l8.2 17.5 19.3 2.6-14 13.5 3.4 19L40 54.4 23.1 63.6l3.4-19-14-13.5 19.3-2.6L40 11Z"
            fill={`url(#${uid}-denim)`}
          />
          <path
            d="M40 11l8.2 17.5 19.3 2.6-14 13.5 3.4 19L40 54.4 23.1 63.6l3.4-19-14-13.5 19.3-2.6L40 11Z"
            fill={`url(#${uid}-twill)`}
          />
          {/* White dashed denim stitching */}
          <path
            d="M40 15l7 15 16.5 2.2-12 11.5 2.9 16.2L40 52l-14.4 7.9 2.9-16.2-12-11.5 16.5-2.2L40 15Z"
            stroke="#EFF6FF"
            strokeWidth="1.5"
            strokeDasharray="3 2.4"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'orange-kitten':
      return (
        /* OPTIONAL: REPLACE WITH TRANSPARENT PNG STICKER ASSET */
        <svg viewBox="0 0 80 80" className={sharedClass} fill="none" aria-hidden="true">
          {/* White die-cut backing */}
          <path
            d="M27 14l4 8c3-1.5 15-1.5 18 0l4-8c2.5 5 3 11 1.5 16 2.5 3 3.5 7 2 11 2 5 2 13-1 19-2 4-5 5-7 5-2 0-3-2-3.5-4h-10c-.5 2-1.5 4-3.5 4-2 0-5-1-7-5-3-6-3-14-1-19-1.5-4-.5-8 2-11-1.5-5-1-11 1.5-16Z"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Body */}
          <ellipse cx="40" cy="52" rx="12" ry="15" fill="#FDBA74" />
          <ellipse cx="40" cy="55" rx="7.5" ry="10.5" fill="#FFF7ED" />
          {/* Paws */}
          <ellipse cx="33" cy="65" rx="4" ry="3" fill="#FFF7ED" stroke="#EA580C" strokeOpacity="0.3" strokeWidth="1" />
          <ellipse cx="47" cy="65" rx="4" ry="3" fill="#FFF7ED" stroke="#EA580C" strokeOpacity="0.3" strokeWidth="1" />
          {/* Ears */}
          <path d="M27 31l1-15 10 9z" fill="#FB923C" />
          <path d="M53 31l-1-15-10 9z" fill="#FB923C" />
          <path d="M29.5 27.5l.6-8 5.4 4.8z" fill="#FECDD3" />
          <path d="M50.5 27.5l-.6-8-5.4 4.8z" fill="#FECDD3" />
          {/* Head */}
          <ellipse cx="40" cy="31" rx="14.5" ry="12.5" fill="#FDBA74" />
          {/* Tabby forehead stripes */}
          <path d="M36 21l1.5 4M40 20v4.5M44 21l-1.5 4" stroke="#EA580C" strokeWidth="1.6" strokeLinecap="round" />
          {/* Muzzle */}
          <ellipse cx="40" cy="35" rx="6" ry="4.5" fill="#FFF7ED" />
          {/* Wide glossy eyes */}
          <circle cx="34" cy="30" r="3.4" fill="#1C1917" />
          <circle cx="46" cy="30" r="3.4" fill="#1C1917" />
          <circle cx="33" cy="28.8" r="1.1" fill="#FFFFFF" />
          <circle cx="45" cy="28.8" r="1.1" fill="#FFFFFF" />
          {/* Nose & mouth */}
          <path d="M38.5 34h3l-1.5 1.8Z" fill="#FB7185" />
          <path d="M37.5 36.8c1 .8 2 .8 2.5 0 .5.8 1.5.8 2.5 0" stroke="#7C2D12" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );

    case 'bunny-scarf':
      return (
        /* OPTIONAL: REPLACE WITH TRANSPARENT PNG STICKER ASSET */
        <svg viewBox="0 0 80 80" className={sharedClass} fill="none" aria-hidden="true">
          {/* Die-cut white backing */}
          <path
            d="M32 10c3.5 0 5.5 7 6 13h4c.5-6 2.5-13 6-13s5.5 7 5 16c4 2.5 6.5 6.5 6.5 11.5 0 3.5-1.5 6.5-4 8.5l4 4-3 5-4-1.5c.5 4 0 9-2.5 11.5-2.5 2-5.5 1-6.5-1h-7c-1 2-4 3-6.5 1-2.5-2.5-3-7.5-2.5-11.5l-4 1.5-3-5 4-4c-2.5-2-4-5-4-8.5 0-5 2.5-9 6.5-11.5-.5-9 1.5-16 5-16Z"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Plush Ears */}
          <ellipse cx="34" cy="21" rx="4.5" ry="11" fill="#F5F5F4" stroke="#D6D3D1" strokeWidth="1" />
          <ellipse cx="46" cy="21" rx="4.5" ry="11" fill="#F5F5F4" stroke="#D6D3D1" strokeWidth="1" />
          {/* Body */}
          <ellipse cx="40" cy="56" rx="11" ry="12" fill="#F5F5F4" stroke="#D6D3D1" strokeWidth="1" />
          <circle cx="28" cy="53" r="4" fill="#F5F5F4" stroke="#D6D3D1" strokeWidth="1" />
          <circle cx="52" cy="53" r="4" fill="#F5F5F4" stroke="#D6D3D1" strokeWidth="1" />
          <ellipse cx="33" cy="66" rx="4" ry="3" fill="#F5F5F4" stroke="#D6D3D1" strokeWidth="1" />
          <ellipse cx="47" cy="66" rx="4" ry="3" fill="#F5F5F4" stroke="#D6D3D1" strokeWidth="1" />
          {/* Head */}
          <ellipse cx="40" cy="38" rx="13.5" ry="11" fill="#FAFAF9" stroke="#D6D3D1" strokeWidth="1" />
          {/* Miffy eyes & cross mouth */}
          <circle cx="34.5" cy="37.5" r="1.6" fill="#171717" />
          <circle cx="45.5" cy="37.5" r="1.6" fill="#171717" />
          <path d="M38.5 40.5l3 2.4M41.5 40.5l-3 2.4" stroke="#171717" strokeWidth="1.2" strokeLinecap="round" />
          {/* Navy Knit Scarf */}
          <rect x="28" y="45" width="24" height="6.5" rx="3.2" fill="#1E3A8A" />
          <path d="M32 50l-4 13 6 1 3-13z" fill="#1E3A8A" />
          <path d="M46 50l4 11-5 1-3-11z" fill="#172554" />
          <path d="M29 63l-1 3M31.5 63.5l-.5 3M33.5 64l-.5 3" stroke="#1E3A8A" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'frog-headphones':
      return (
        /* OPTIONAL: REPLACE WITH TRANSPARENT PNG STICKER ASSET */
        <svg viewBox="0 0 80 80" className={sharedClass} fill="none" aria-hidden="true">
          {/* Die-cut white backing */}
          <circle cx="40" cy="40" r="27" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="4" />
          {/* Headband */}
          <path
            d="M19 36c0-13 9-22 21-22s21 9 21 22"
            stroke="#27272A"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* Body / white shirt with blue star */}
          <rect x="27" y="48" width="26" height="16" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          <path d="M24 51c-3 2-3 6 0 7l4-2v-5Z" fill="#4ADE80" />
          <path d="M56 51c3 2 3 6 0 7l-4-2v-5Z" fill="#4ADE80" />
          <rect x="31" y="64" width="6" height="5" rx="2" fill="#4ADE80" />
          <rect x="43" y="64" width="6" height="5" rx="2" fill="#4ADE80" />
          {/* Blue star on shirt */}
          <path
            d="M40 51.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5 1.6-3.3Z"
            fill="#60A5FA"
          />
          {/* Frog Head */}
          <circle cx="31" cy="26" r="6" fill="#4ADE80" />
          <circle cx="49" cy="26" r="6" fill="#4ADE80" />
          <ellipse cx="40" cy="38" rx="16" ry="13" fill="#4ADE80" />
          {/* Eyes & `:3` mouth */}
          <circle cx="31" cy="26" r="2.2" fill="#171717" />
          <circle cx="49" cy="26" r="2.2" fill="#171717" />
          <path d="M35.5 37c1.5 1.8 3.5 1.8 4.5 0 1 1.8 3 1.8 4.5 0" stroke="#171717" strokeWidth="1.8" strokeLinecap="round" />
          {/* Grey Over-Ear Headphones */}
          <rect x="14" y="29" width="8" height="15" rx="4" fill="#94A3B8" stroke="#475569" strokeWidth="1.2" />
          <rect x="58" y="29" width="8" height="15" rx="4" fill="#94A3B8" stroke="#475569" strokeWidth="1.2" />
        </svg>
      );

    case 'tada-guy':
      return (
        /* OPTIONAL: REPLACE WITH TRANSPARENT PNG STICKER ASSET */
        <svg viewBox="0 0 80 80" className={sharedClass} fill="none" aria-hidden="true">
          {/* Die-cut white backing */}
          <path
            d="M31 12c4 0 7 3 7 7v4l17-4 5 4-15 6 13 9-5 5-15-6-3 12 7 15-6 3-8-12-9 12-5-3 9-14 2-18c-3-4-2-10 1-14 1-3 4-6 8-6Z"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Head */}
          <circle cx="31" cy="18" r="5.5" fill="#D97706" />
          <path d="M26 16.5c0-3 2.5-5 5.5-5s5 1.8 5 4.2c-2-.8-7-.8-10.5.8Z" fill="#171717" />
          {/* Black suit leaning & presenting */}
          <path d="M24 25l12-2 4 19-13 3-3-20Z" fill="#18181B" />
          {/* Arms gesturing toward right */}
          <path d="M34 25l18-3 2 4-17 4z" fill="#18181B" />
          <path d="M34 33l16 8-2 4-16-7z" fill="#18181B" />
          {/* Hands */}
          <circle cx="55" cy="23.5" r="3" fill="#D97706" />
          <circle cx="52" cy="43.5" r="3" fill="#D97706" />
          {/* Suit legs & shoes */}
          <path d="M27 44l-8 19 4.5 2 8.5-18z" fill="#18181B" />
          <path d="M36 42l8 20-4.5 2-8.5-19z" fill="#27272A" />
          <ellipse cx="20" cy="65" rx="4" ry="2.2" fill="#09090B" />
          <ellipse cx="43" cy="64" rx="4" ry="2.2" fill="#09090B" />
        </svg>
      );

    case 'funny-cat':
      return (
        /* OPTIONAL: REPLACE WITH TRANSPARENT PNG STICKER ASSET */
        <svg viewBox="0 0 80 80" className={sharedClass} fill="none" aria-hidden="true">
          {/* Die-cut white backing */}
          <path
            d="M15 20l14 9c7-2 15-2 22 0l14-9-4 18c2 5 2 11 0 16-2 7-9 13-21 13s-19-6-21-13c-2-5-2-11 0-16l-4-18Z"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Ears */}
          <path d="M16 21l15 10-7 8Z" fill="#57534E" />
          <path d="M64 21l-15 10 7 8Z" fill="#57534E" />
          {/* Wide close-up face */}
          <path
            d="M22 36c0-10 8-15 18-15s18 5 18 15c2 8 1 20-3 26-3.5 4.5-9 6-15 6s-11.5-1.5-15-6c-4-6-5-18-3-26Z"
            fill="#F5F5F4"
          />
          {/* Tabby patches over eyes */}
          <path d="M22 34c1-7 7-12 14-12-2 6-5 11-11 14l-3-2Z" fill="#57534E" />
          <path d="M58 34c-1-7-7-12-14-12 2 6 5 11 11 14l3-2Z" fill="#57534E" />
          {/* Wide-angle close-up eyes */}
          <ellipse cx="29" cy="36" rx="4.8" ry="3.8" fill="#84CC16" />
          <ellipse cx="51" cy="36" rx="4.8" ry="3.8" fill="#84CC16" />
          <circle cx="29" cy="36" r="2.2" fill="#09090B" />
          <circle cx="51" cy="36" r="2.2" fill="#09090B" />
          <circle cx="28" cy="35" r="0.8" fill="#FFFFFF" />
          <circle cx="50" cy="35" r="0.8" fill="#FFFFFF" />
          {/* Big close-up pink nose */}
          <ellipse cx="40" cy="46" rx="4.5" ry="3.8" fill="#FDA4AF" />
          <path d="M36 53c2.5 1.5 5.5 1.5 8 0" stroke="#78716C" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'googly-eyes':
      return (
        /* OPTIONAL: REPLACE WITH TRANSPARENT PNG STICKER ASSET */
        <svg viewBox="0 0 80 80" className={sharedClass} fill="none" aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-eye`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="75%" stopColor="#F3F4F6" />
              <stop offset="100%" stopColor="#D1D5DB" />
            </radialGradient>
          </defs>
          {/* Die-cut white backing */}
          <circle cx="25" cy="40" r="16.5" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="4" />
          <circle cx="55" cy="40" r="16.5" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="4" />
          {/* Left Plastic Dome */}
          <circle cx="25" cy="40" r="14.5" fill={`url(#${uid}-eye)`} stroke="#D1D5DB" strokeWidth="1.2" />
          <circle cx="27.5" cy="43" r="8" fill="#09090B" />
          <ellipse cx="20" cy="33" rx="3" ry="1.8" transform="rotate(-25 20 33)" fill="#FFFFFF" fillOpacity="0.9" />
          {/* Right Plastic Dome */}
          <circle cx="55" cy="40" r="14.5" fill={`url(#${uid}-eye)`} stroke="#D1D5DB" strokeWidth="1.2" />
          <circle cx="52.5" cy="43" r="8" fill="#09090B" />
          <ellipse cx="50" cy="33" rx="3" ry="1.8" transform="rotate(-25 50 33)" fill="#FFFFFF" fillOpacity="0.9" />
        </svg>
      );
  }
}
