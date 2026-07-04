"use client";

/**
 * File: components/ProfileScreen.tsx
 * Description: Preferences configurator, trip planner, and Travel Personality vector visualization (Notion inspired).
 * Author: Staff UX & Architecture Engineer
 */

import React, { useState, useTransition } from 'react';
import { UserProfile, UserPreferences, TravelPersonalityScore } from '@/types';
import { User, ShieldAlert, Sliders, RefreshCw, BarChart2, Sparkles } from 'lucide-react';

interface ProfileScreenProps {
    profile: UserProfile;
    completeOnboarding: (name: string, preferences: UserPreferences, currentCity: string) => void;
    resetProfile: () => void;
}

export function ProfileScreen({ profile, completeOnboarding, resetProfile }: ProfileScreenProps) {
    const [name, setName] = useState<string>(profile.name);
    const [currentCity, setCurrentCity] = useState<string>(profile.currentCity || 'New York');
    const [budget, setBudget] = useState<UserProfile['preferences']['budgetTierPreference']>(
        profile.preferences.budgetTierPreference
    );
    const [duration, setDuration] = useState<number>(profile.preferences.tripDurationDays);
    const [companions, setCompanions] = useState<UserProfile['preferences']['companions']>(
        profile.preferences.companions
    );

    const [isPending, startTransition] = useTransition();

    const handleSave = () => {
        startTransition(() => {
            completeOnboarding(
                name,
                {
                    budgetTierPreference: budget,
                    tripDurationDays: duration,
                    companions
                },
                currentCity
            );
        });
    };

    // Convert personality scores into dynamic vector bars if score exists
    const scores = profile.personality?.scores || {
        adventure: 0.5,
        culture: 0.5,
        nature: 0.5,
        culinary: 0.5,
        relaxation: 0.5,
        nightlife: 0.5,
        history: 0.5,
        wellness: 0.5
    };

    const personalityProgress = [
        {
            name: 'Cultural Collector',
            value: Math.round(((scores.culture + scores.history) / 2) * 100)
        },
        {
            name: 'Hidden Explorer',
            value: Math.round(((scores.nature + scores.adventure) / 2) * 100)
        },
        {
            name: 'Food Nomad',
            value: Math.round(scores.culinary * 100)
        },
        {
            name: 'Adventure Seeker',
            value: Math.round(scores.adventure * 100)
        }
    ];

    return (
        <div className="flex-1 flex flex-col justify-start max-w-md w-full mx-auto px-4 pb-24 pt-4 bg-white relative">

            {/* Header */}
            <div className="flex flex-col px-2 mt-2 mb-6">
                <h1 className="text-3xl font-extrabold tracking-tight text-black flex items-center gap-2">
                    Profile <User className="h-6 w-6 text-black" />
                </h1>
                <p className="text-[13px] text-slate-505 mt-1 uppercase tracking-widest font-semibold">
                    Configure preferences & view analytics
                </p>
            </div>

            {/* Notion inspired workspace details */}
            <div className="flex flex-col gap-6 font-sans">

                {/* Name input */}
                <div className="flex flex-col gap-1.5 px-1">
                    <label htmlFor="profile-name-input" className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Traveler Name
                    </label>
                    <input
                        id="profile-name-input"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 px-4 text-xs font-semibold focus:outline-none focus:border-slate-350 focus:bg-white transition-all text-black"
                    />
                </div>

                {/* Current City input */}
                <div className="flex flex-col gap-1.5 px-1">
                    <label htmlFor="profile-city-input" className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Current City
                    </label>
                    <input
                        id="profile-city-input"
                        type="text"
                        value={currentCity}
                        onChange={(e) => setCurrentCity(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 px-4 text-xs font-semibold focus:outline-none focus:border-slate-350 focus:bg-white transition-all text-black"
                    />
                </div>

                {/* Travel Personality Dashboard */}
                <div className="border border-slate-100 rounded-[28px] p-6 bg-white flex flex-col gap-4 shadow-xs">
                    <div className="flex justify-between items-baseline border-b border-slate-100 pb-3">
                        <h3 className="text-xs font-extrabold text-black uppercase tracking-widest flex items-center gap-1.5">
                            <Sparkles className="h-4 w-4 text-black animate-pulse" /> Travel Personality
                        </h3>
                        <span className="text-[10px] text-slate-400 font-mono font-bold">
                            {profile.swipeHistory.length} Swipes Calibrated
                        </span>
                    </div>

                    <div className="flex flex-col gap-1.5 mt-1">
                        <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest">Active Archetype</span>
                        <div className="text-lg font-black tracking-tight text-black uppercase leading-none">
                            {profile.personality?.archetype || 'Balanced Wanderer'}
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed font-semibold mt-1">
                            {profile.personality?.summaryDescription || 'Swipe destination cards in the deck to automatically calibrate and unlock your active archetype definition matches.'}
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 mt-2 pt-3 border-t border-slate-100">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Personality Affinity Matches</span>
                        {personalityProgress.map((item) => (
                            <div key={item.name} className="flex flex-col gap-1">
                                <div className="flex justify-between text-[11px] font-bold text-slate-700">
                                    <span>{item.name}</span>
                                    <span className="font-mono text-slate-400">{item.value}%</span>
                                </div>
                                <div className="h-1.5 bg-slate-50 border border-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-black rounded-full transition-all duration-500 ease-out"
                                        style={{ width: `${item.value}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Preference Sliders */}
                <div className="border border-slate-100 rounded-[28px] p-6 bg-white flex flex-col gap-5 shadow-xs">
                    <h3 className="text-xs font-extrabold text-black uppercase tracking-widest flex items-center gap-1.5">
                        <Sliders className="h-4 w-4" /> Trip Preferences
                    </h3>

                    {/* Budget preference */}
                    <div className="flex flex-col gap-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Budget Level</span>
                        <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Budget levels selection">
                            {([1, 2, 3, 4, 'any'] as const).map((tier) => (
                                <button
                                    key={tier}
                                    onClick={() => setBudget(tier)}
                                    aria-pressed={budget === tier}
                                    aria-label={tier === 'any' ? 'Any budget level' : `Budget level ${tier}`}
                                    className={`py-2 rounded-xl text-xs font-bold transition-all border ${budget === tier
                                        ? 'bg-black border-black text-white'
                                        : 'bg-slate-50 border-slate-100 text-slate-500 hover:bg-slate-100'
                                        }`}
                                >
                                    {tier === 'any' ? 'All' : '$'.repeat(Number(tier))}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Trip Duration */}
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-baseline">
                            <label htmlFor="profile-duration-input" className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                Preferred Duration
                            </label>
                            <span className="text-xs font-bold text-black">{duration} Days</span>
                        </div>
                        <input
                            id="profile-duration-input"
                            type="range"
                            min={2}
                            max={30}
                            value={duration}
                            onChange={(e) => setDuration(Number(e.target.value))}
                            aria-label="Preferred duration in days"
                            aria-valuenow={duration}
                            aria-valuemin={2}
                            aria-valuemax={30}
                            className="w-full accent-black h-1 bg-slate-100 rounded-lg cursor-pointer"
                        />
                    </div>

                    {/* Companions selection */}
                    <div className="flex flex-col gap-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Companions</span>
                        <div className="grid grid-cols-2 gap-2" role="group" aria-label="Companions selection">
                            {['solo', 'partner', 'friends', 'family'].map((type) => (
                                <button
                                    key={type}
                                    onClick={() => setCompanions(type as 'solo' | 'partner' | 'friends' | 'family')}
                                    aria-pressed={companions === type}
                                    aria-label={`Companion: ${type}`}
                                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all text-center capitalize ${companions === type
                                        ? 'bg-black border-black text-white'
                                        : 'bg-slate-50 border-slate-105 text-slate-505 hover:bg-slate-100'
                                        }`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Apply button */}
                    <button
                        onClick={handleSave}
                        disabled={isPending}
                        className="w-full bg-slate-50 border border-slate-100 hover:bg-black hover:text-white hover:border-black text-black font-extrabold text-xs py-3 rounded-xl transition-all"
                    >
                        {isPending ? 'Syncing...' : 'Save Preferences'}
                    </button>
                </div>

                {/* Vector analytic scores (Notion horizontal progress bars) */}
                <div className="border border-slate-100 rounded-[28px] p-6 bg-white flex flex-col gap-4 shadow-xs">
                    <h3 className="text-xs font-extrabold text-black uppercase tracking-widest flex items-center gap-1.5">
                        <BarChart2 className="h-4 w-4" /> Travel Vibe Vectors
                    </h3>

                    <div className="flex flex-col gap-3.5 mt-1">
                        {(Object.keys(scores) as Array<keyof TravelPersonalityScore>).map((key) => (
                            <div key={key} className="flex items-center gap-4">
                                <span className="text-[11px] font-bold text-slate-600 capitalize w-20 shrink-0 select-none">
                                    {key}
                                </span>

                                <div className="flex-1 h-2 bg-slate-50 border border-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-black rounded-full transition-all duration-300"
                                        style={{ width: `${scores[key] * 100}%` }}
                                    />
                                </div>

                                <span className="text-[9px] font-mono font-bold text-slate-400 w-6 text-right">
                                    {Math.round(scores[key] * 100)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Configurations Reset Wiping button */}
                <div className="border border-slate-100 rounded-[28px] p-6 bg-slate-50/50 flex flex-col gap-3">
                    <h4 className="text-xs font-bold text-slate-620 uppercase flex items-center gap-1">
                        <ShieldAlert className="h-4 w-4 text-black" /> Danger Zone
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-normal">
                        Resetting clears swipe history logs, resets travel personality templates, and wipes recommendations cache.
                    </p>
                    <button
                        onClick={() => {
                            if (window.confirm('Reset travel blueprint completely?')) {
                                resetProfile();
                            }
                        }}
                        className="border border-slate-200 bg-white hover:bg-slate-50 text-rose-600 font-extrabold text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-1"
                    >
                        <RefreshCw className="h-4 w-4" /> Reset Travel Blueprint
                    </button>
                </div>

            </div>
        </div>
    );
}
export default ProfileScreen;
