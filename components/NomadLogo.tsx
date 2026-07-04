/**
 * File: components/NomadLogo.tsx
 * Description: Extremely cute Nomad branding logo component featuring a happy smiling globe wearing digital nomad headphones.
 * Author: Staff UX & Architecture Engineer
 */

import React from 'react';

interface NomadLogoProps {
    className?: string;
    showText?: boolean;
    size?: number;
}

export function NomadLogo({ className = '', showText = false, size = 48 }: NomadLogoProps) {
    return (
        <div className={`flex items-center gap-2.5 ${className}`}>
            <svg
                width={size}
                height={size}
                viewBox="0 0 200 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0 animate-bounce-slow"
                style={{ animationDuration: '4s' }}
            >
                {/* Headphones headband */}
                <path
                    d="M 45 105 A 55 55 0 0 1 155 105"
                    fill="none"
                    stroke="black"
                    strokeWidth="8"
                    strokeLinecap="round"
                />

                {/* Main Globe Body */}
                <circle
                    cx="100"
                    cy="112"
                    r="52"
                    fill="white"
                    stroke="black"
                    strokeWidth="8"
                />

                {/* Minimalist Grid lines (meridians and parallels) */}
                <path
                    d="M 68 88 A 52 52 0 0 0 132 88"
                    fill="none"
                    stroke="slate-200"
                    strokeWidth="4"
                    strokeDasharray="4 4"
                />
                <path
                    d="M 52 112 H 148"
                    fill="none"
                    stroke="slate-200"
                    strokeWidth="4"
                    strokeDasharray="4 4"
                />
                <path
                    d="M 100 60 V 164"
                    fill="none"
                    stroke="slate-200"
                    strokeWidth="4"
                    strokeDasharray="4 4"
                />

                {/* Cute rosy cheeks */}
                <circle cx="75" cy="120" r="6" fill="#FFA5A5" />
                <circle cx="125" cy="120" r="6" fill="#FFA5A5" />

                {/* Cute smiling eyes */}
                <path
                    d="M 80 110 Q 85 106 90 110"
                    fill="none"
                    stroke="black"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                />
                <path
                    d="M 110 110 Q 115 106 120 110"
                    fill="none"
                    stroke="black"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                />

                {/* Happy cute tongue sticking out / open mouth */}
                <path
                    d="M 94 121 Q 100 127 106 121"
                    fill="none"
                    stroke="black"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                />

                {/* Headphones ear cushions */}
                <rect
                    x="34"
                    y="92"
                    width="14"
                    height="32"
                    rx="7"
                    fill="black"
                />
                <rect
                    x="152"
                    y="92"
                    width="14"
                    height="32"
                    rx="7"
                    fill="black"
                />
            </svg>

            {showText && (
                <div className="flex flex-col gap-0.5">
                    <span className="text-xl font-black text-black leading-none tracking-tight">nomad</span>
                    <span className="text-[8px] text-slate-400 font-extrabold uppercase tracking-widest leading-none">AI Travel Matchmaker</span>
                </div>
            )}
        </div>
    );
}

export default NomadLogo;
