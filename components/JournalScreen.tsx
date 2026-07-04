"use client";

/**
 * File: components/JournalScreen.tsx
 * Description: Travel Journal showcasing active Travel Personality archetype and matched destination itineraries.
 * Author: Staff UX & Architecture Engineer
 */

import React, { useState, useEffect, useTransition, useMemo } from 'react';
import { UserProfile, RecommendedDestinationMatch, RecommendationResponse } from '@/types';
import { MockAIService } from '@/services/ai';
import { INITIAL_SWIPE_DESTINATIONS } from '@/constants/destinations';
import { calculateAffinityScore } from '@/utils/calculations';
import { BookMarked, Sparkles, Compass, ShieldAlert, Calendar, Gift } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface JournalScreenProps {
    profile: UserProfile;
}

function RecommendationSkeleton() {
    return (
        <div className="border border-slate-100 rounded-[28px] overflow-hidden bg-white text-black p-6 flex flex-col gap-4 animate-pulse">
            <div className="flex justify-between items-start">
                <div className="flex flex-col gap-2">
                    <div className="h-5 w-32 bg-slate-100 rounded-lg" />
                    <div className="h-3.5 w-24 bg-slate-100/80 rounded-md" />
                </div>
                <div className="h-6 w-16 bg-slate-100 rounded-full" />
            </div>
            <div className="space-y-2 mt-2">
                <div className="h-3 w-full bg-slate-100 rounded-md" />
                <div className="h-3 w-5/6 bg-slate-100 rounded-md" />
            </div>
            <div className="h-9 w-full bg-slate-100 rounded-xl mt-2" />
        </div>
    );
}

export function JournalScreen({ profile }: JournalScreenProps) {
    const [recommendations, setRecommendations] = useState<RecommendedDestinationMatch[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [expandedMatchId, setExpandedMatchId] = useState<string | null>(null);
    const [, startTransition] = useTransition();

    const likedSwipes = useMemo(() => {
        return profile.swipeHistory.filter(s => s.direction === 'right');
    }, [profile.swipeHistory]);

    // Trigger recommendation processing based on liked cards
    useEffect(() => {
        if (likedSwipes.length === 0) {
            setRecommendations([]);
            return;
        }

        const loadRecommendations = async () => {
            setLoading(true);
            try {
                // Convert swiped IDs to actual destinations
                const likedCards = INITIAL_SWIPE_DESTINATIONS.filter(d =>
                    likedSwipes.some(s => s.destinationId === d.id)
                );

                if (likedCards.length > 0 && profile.personality) {
                    let res: RecommendationResponse;
                    try {
                        const response = await fetch('/api/recommendations', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                personality: profile.personality,
                                preferences: profile.preferences,
                                historyOfLikes: likedCards,
                                currentCity: profile.currentCity
                            })
                        });

                        if (!response.ok) {
                            throw new Error(`API status request failed: ${response.status}`);
                        }

                        res = await response.json();
                    } catch (netErr) {
                        console.warn('Google Gemini API route unresolved. Running Mock Service locally:', netErr);
                        const ai = new MockAIService();
                        res = await ai.generateMatchRecommendations({
                            personality: profile.personality,
                            preferences: profile.preferences,
                            historyOfLikes: likedCards
                        });
                    }

                    startTransition(() => {
                        // Merge custom calculations scores
                        const hydratedMatches = res.recommendedMatches.map((m: RecommendedDestinationMatch) => {
                            const matchedDest = INITIAL_SWIPE_DESTINATIONS.find(d =>
                                d.name.toLowerCase() === m.name.toLowerCase()
                            );
                            const exactScore = matchedDest && profile.personality
                                ? calculateAffinityScore(profile.personality.scores, matchedDest)
                                : m.affinityScore;
                            return {
                                ...m,
                                affinityScore: exactScore
                            };
                        });
                        setRecommendations(hydratedMatches);
                    });
                }
            } catch (err) {
                console.error('Failed generating AI match recommendations:', err);
            } finally {
                setLoading(false);
            }
        };

        loadRecommendations();
    }, [profile.personality, profile.preferences, profile.currentCity, likedSwipes]);

    return (
        <div className="flex-1 flex flex-col justify-start max-w-md w-full mx-auto px-4 pb-24 pt-4 bg-white relative">
            {/* Header */}
            <div className="flex flex-col px-2 mt-2 mb-6">
                <h1 className="text-3xl font-extrabold tracking-tight text-black flex items-center gap-2">
                    Journal <BookMarked className="h-6 w-6 text-black" />
                </h1>
                <p className="text-[13px] text-slate-500 mt-1 uppercase tracking-widest font-semibold">
                    Your travel blueprint & AI itinerary matches
                </p>
            </div>

            {/* 1. Travel Personality Identity card (High contrast solid borders, no gradients) */}
            <div className="border border-black rounded-[32px] p-6 mb-8 bg-neutral-900 text-white flex flex-col gap-4 shadow-sm relative overflow-hidden">
                <div className="flex justify-between items-start">
                    <div className="flex flex-col">
                        <span className="text-[9px] uppercase tracking-widest bg-white/10 text-neutral-300 font-bold px-2 py-0.5 rounded-md self-start">
                            Travel Personality Archetype
                        </span>
                        <h2 className="text-xl font-extrabold tracking-tight mt-2 text-white leading-none">
                            {profile.personality?.archetype || 'The Exploration Cadet'}
                        </h2>
                    </div>
                    <Sparkles className="h-5 w-5 text-white animate-pulse" />
                </div>

                <p className="text-xs text-neutral-350 leading-relaxed font-sans mt-1">
                    {profile.personality?.summaryDescription || 'Complete swiping on at least one destination card to formulate a travel profile with vector similarity.'}
                </p>

                {profile.personality && (
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10 text-xs">
                        <div>
                            <span className="text-[9px] text-neutral-400 block uppercase font-bold tracking-wider">Primary Affinity</span>
                            <span className="font-semibold text-white capitalize">{profile.personality.primaryCategory}</span>
                        </div>
                        <div>
                            <span className="text-[9px] text-neutral-400 block uppercase font-bold tracking-wider">Secondary Affinity</span>
                            <span className="font-semibold text-white capitalize">{profile.personality.secondaryCategory}</span>
                        </div>
                    </div>
                )}
            </div>

            {/* 2. Recommendations checklist container */}
            <div className="flex flex-col gap-5">
                <h3 className="text-xs font-extrabold text-black uppercase tracking-widest px-1">
                    Curated Destination Matches ({recommendations.length})
                </h3>

                {loading ? (
                    <div className="flex flex-col gap-4">
                        <RecommendationSkeleton />
                        <RecommendationSkeleton />
                        <RecommendationSkeleton />
                    </div>
                ) : recommendations.length > 0 ? (
                    recommendations.map((match) => {
                        const isExpanded = expandedMatchId === match.destinationId;
                        return (
                            <div
                                key={match.destinationId}
                                className="border border-slate-150 rounded-[28px] overflow-hidden bg-white text-black transition-all shadow-xs"
                            >
                                {/* Header card preview */}
                                <div className="p-6 flex flex-col gap-3">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="text-lg font-black tracking-tight leading-none">{match.name}</h4>
                                            <span className="text-xs text-slate-405 font-medium mt-1.5 block">
                                                {match.country} {match.bestVisitingTime ? `• Best Season: ${match.bestVisitingTime}` : ''}
                                            </span>
                                        </div>
                                        {/* Affinity Score tag */}
                                        <div className="bg-black text-white text-[10px] font-extrabold tracking-widest px-3 py-1 rounded-full uppercase">
                                            {match.affinityScore}% MATCH
                                        </div>
                                    </div>

                                    <p className="text-xs text-slate-600 leading-relaxed">
                                        {match.whyItsAMatch}
                                    </p>

                                    <button
                                        onClick={() => setExpandedMatchId(isExpanded ? null : match.destinationId)}
                                        className="mt-2 text-xs font-bold text-black border border-slate-100 py-2.5 rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-center gap-1.5 w-full"
                                    >
                                        <Calendar className="h-3.5 w-3.5" />
                                        {isExpanded ? 'Hide Itinerary Details' : 'Reveal Personalized Itinerary'}
                                    </button>
                                </div>

                                {/* Collapsible Deep Details */}
                                <AnimatePresence>
                                    {isExpanded && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="border-t border-slate-100 bg-slate-50/50 p-6 flex flex-col gap-6"
                                        >
                                            {/* Cultural story connection */}
                                            <div className="flex flex-col gap-2">
                                                <span className="text-[9px] uppercase tracking-widest font-extrabold text-slate-400">Cultural Resonance</span>
                                                <p className="text-xs italic text-slate-650 leading-relaxed font-sans">
                                                    &ldquo;{match.culturalNarrative}&rdquo;
                                                </p>
                                            </div>

                                            {/* Hidden Gems lists */}
                                            <div className="flex flex-col gap-2">
                                                <span className="text-[9px] uppercase tracking-widest font-extrabold text-slate-400 flex items-center gap-1">
                                                    <Gift className="h-3.5 w-3.5" /> Curated Hidden Gems
                                                </span>
                                                <div className="flex flex-col gap-2.5">
                                                    {match.recommendedHiddenGems.map((gem, idx) => (
                                                        <div key={idx} className="bg-white p-4 border border-slate-100 rounded-2xl">
                                                            <h5 className="text-[11px] font-bold text-black">{gem.name}</h5>
                                                            <p className="text-[10px] text-slate-500 mt-1 leading-snug">{gem.description}</p>
                                                            <span className="text-[9px] text-slate-350 block mt-1.5 font-mono">Location: {gem.locationDetails}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Three Day plan */}
                                            <div className="flex flex-col gap-2">
                                                <span className="text-[9px] uppercase tracking-widest font-extrabold text-slate-400">
                                                    Day-by-Day Journey
                                                </span>

                                                <div className="flex flex-col gap-3">
                                                    {match.suggestedThreeDayItinerary.map((day, idx) => (
                                                        <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col gap-2">
                                                            <span className="text-[10px] font-extrabold text-rose-500 uppercase tracking-widest">
                                                                Day {day.dayNumber}: {day.theme}
                                                            </span>

                                                            <div className="flex flex-col gap-2 pt-1">
                                                                {day.activities.map((act, actIdx) => (
                                                                    <div key={actIdx} className="border-l border-slate-200 pl-3 py-0.5">
                                                                        <span className="text-[9px] font-bold uppercase text-slate-400 font-mono tracking-wider">{act.timeOfDay}</span>
                                                                        <h6 className="text-[11px] font-extrabold text-black mt-0.5">{act.title}</h6>
                                                                        <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">{act.description}</p>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Security etiquette hints */}
                                            {match.localEtiquetteAlerts.length > 0 && (
                                                <div className="bg-slate-100 p-4 rounded-2xl border border-slate-150 flex flex-col gap-1.5">
                                                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                                                        <ShieldAlert className="h-3.5 w-3.5 text-black" /> Local Etiquette Advisory
                                                    </span>
                                                    <ul className="list-disc pl-4 text-[10px] text-slate-650 flex flex-col gap-1">
                                                        {match.localEtiquetteAlerts.map((n, idx) => <li key={idx}>{n}</li>)}
                                                    </ul>
                                                </div>
                                            )}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })
                ) : (
                    /* Empty matches state */
                    <div className="py-20 text-center border border-dashed border-slate-200 rounded-3xl bg-slate-50/50">
                        <Compass className="h-8 w-8 text-slate-350 mx-auto mb-3" />
                        <p className="text-xs text-slate-400 max-w-[200px] mx-auto leading-relaxed">
                            No matching destinations in your journal yet. Matches will formulate here automatically as you swipe right.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
export default JournalScreen;
