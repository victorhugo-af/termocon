/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface TermoconLogoProps {
  className?: string;
  size?: number;
}

export default function TermoconLogo({ className = '', size = 48 }: TermoconLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Termocon Logo"
    >
      <defs>
        {/* Graphite Gray Gradient (Left Face) */}
        <linearGradient id="leftFaceGrad" x1="25" y1="50" x2="60" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4B5563" />
          <stop offset="100%" stopColor="#1F2937" />
        </linearGradient>

        {/* Cyan Blue Gradient (Right Face) */}
        <linearGradient id="rightFaceGrad" x1="60" y1="50" x2="95" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#0891B2" />
        </linearGradient>

        {/* Top Face Soft Frost Gradient */}
        <linearGradient id="topFaceGrad" x1="60" y1="20" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>

        {/* Air Jet Glow (Cyan) */}
        <linearGradient id="airJetGrad" x1="75" y1="35" x2="115" y2="65" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.1" />
        </linearGradient>

        {/* Water Droplet Glow */}
        <linearGradient id="dropGrad" x1="25" y1="85" x2="25" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>

      {/* BACKGROUND ELEMENTS / SUBTLE AMBIENCE (Optional, keeping it clean and minimal) */}

      {/* AIR JETS / WIND SWELLS FROM THE RIGHT (Frozen gusts freezing the right side) */}
      <g className="animate-pulse" style={{ animationDuration: '3s' }}>
        {/* Jet 1 */}
        <path
          d="M 115 40 C 95 35, 80 48, 65 52 C 75 58, 92 48, 115 46 Z"
          fill="url(#airJetGrad)"
          opacity="0.8"
        />
        {/* Jet 2 */}
        <path
          d="M 110 60 C 90 58, 85 70, 70 72 C 80 76, 92 68, 110 66 Z"
          fill="url(#airJetGrad)"
          opacity="0.6"
        />
        {/* Jet 3 (High-speed thin gust) */}
        <path
          d="M 105 25 C 85 28, 80 38, 60 40 C 72 42, 85 34, 105 31 Z"
          fill="url(#airJetGrad)"
          opacity="0.4"
        />
      </g>

      {/* THE ICE CUBE */}
      {/* 1. TOP FACE */}
      <path
        d="M 60 20 L 95 38 L 60 56 L 25 38 Z"
        fill="url(#topFaceGrad)"
        stroke="#FFFFFF"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* 2. LEFT FACE (Subtly melting/dripping at the bottom) */}
      {/* Rather than a strict diamond, we curve the bottom edge to simulate a melting droplet */}
      <path
        d="M 25 38 
           L 60 56 
           L 60 92 
           C 52 92, 45 96, 42 100
           C 40 102, 38 102, 36 98
           C 34 94, 28 84, 25 74 
           Z"
        fill="url(#leftFaceGrad)"
        stroke="#FFFFFF"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* 3. RIGHT FACE (Being frozen/crisp and sharply cut) */}
      <path
        d="M 60 56 L 95 38 L 95 74 L 60 92 Z"
        fill="url(#rightFaceGrad)"
        stroke="#FFFFFF"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* DETAILED FEATURES */}
      {/* Subtle melting water droplet falling from the bottom-left edge */}
      <path
        d="M 33 99 C 33 96, 36 96, 36 99 C 36 103, 31 108, 31 110 C 31 108, 29 103, 33 99 Z"
        fill="url(#dropGrad)"
        className="animate-bounce"
        style={{ animationDuration: '2.5s' }}
      />
      
      {/* Stylized frost spark/star highlight on the sharp frozen right side */}
      <path
        d="M 82 52 L 84 56 L 88 58 L 84 60 L 82 64 L 80 60 L 76 58 L 80 56 Z"
        fill="#FFFFFF"
        opacity="0.95"
      />
      
      {/* Extra freezing crystalline line accents */}
      <path
        d="M 68 62 L 86 52"
        stroke="#E2E8F0"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M 72 74 L 90 64"
        stroke="#E2E8F0"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      
      {/* Subtle melt highlight line on the left side */}
      <path
        d="M 29 45 Q 36 60 38 80"
        stroke="#94A3B8"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}
