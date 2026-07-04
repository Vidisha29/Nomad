"use client";

/**
 * File: components/DiscoverScreen.tsx
 * Description: 4-Way Tinder-style swipe interface with Framer Motion drag gestures.
 * Author: Staff UX & Architecture Engineer
 */

import React, { useState, useTransition, useMemo } from 'react';
import { motion, useMotionValue, useTransform, useAnimation, PanInfo } from 'framer-motion';
import { Compass, Heart, X, Undo2, Award, Clock, MapPin } from 'lucide-react';
import { Destination, SwipeDirection, UserProfile } from '@/types';
import { INITIAL_SWIPE_DESTINATIONS } from '@/constants/destinations';
import { calculateAffinityScore } from '@/utils/calculations';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { NomadLogo } from './NomadLogo';

interface DiscoverScreenProps {
    profile: UserProfile;
    onSwipe: (id: string, direction: SwipeDirection) => void;
    onReset: () => void;
}

// Compute distance from NY baseline
function getDistanceText(destLat: number, destLon: number): string {
    const lat1 = 40.7128;
    const lon1 = -74.0060;

    const R = 3958.8; // Radius of Earth in miles
    const dLat = (destLat - lat1) * Math.PI / 180;
    const dLon = (destLon - lon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(destLat * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = Math.round(R * c);
    return `${distance.toLocaleString()} miles away`;
}

// Emotional hook config
function getEmotionalHook(id: string): string {
    switch (id) {
        case 'dest-kyoto-japan':
            return "Find stillness in the whisper of centuries-old bamboo.";
        case 'dest-marrakech-morocco':
            return "Lose yourself in terracotta corridors of sensory mosaic.";
        case 'dest-reykjavik-iceland':
            return "Touch raw thermal earth where spirits dance in the polar sky.";
        default:
            return "Touch the pulse of ancient tradition and native culture.";
    }
}

export function DiscoverScreen({ profile, onSwipe, onReset }: DiscoverScreenProps) {
    const [deck, setDeck] = useState<Destination[]>(INITIAL_SWIPE_DESTINATIONS);
    const [currentIndex, setCurrentIndex] = useState<number>(INITIAL_SWIPE_DESTINATIONS.length - 1);
    const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
    const [showStory, setShowStory] = useState<boolean>(false);
    const [showSimilar, setShowSimilar] = useState<boolean>(false);

    const [, startTransition] = useTransition();
    const activeCard = currentIndex >= 0 ? deck[currentIndex] : null;

    // Track swipe history list
    const swipeHistoryKeys = useMemo(() => {
        return profile.swipeHistory.map(s => s.destinationId);
    }, [profile.swipeHistory]);

    // Motion values
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // interpolations for rotations & opacities
    const rotate = useTransform(x, [-200, 200], [-13, 13]);
    const likeOpacity = useTransform(x, [0, 80], [0, 1]);
    const nopeOpacity = useTransform(x, [-80, 0], [1, 0]);

    // Up/Down overlays
    const storyOpacity = useTransform(y, [-80, 0], [1, 0]);
    const similarOpacity = useTransform(y, [0, 80], [0, 1]);

    // Background card interpolations
    const nextScale = useTransform(x, [-150, 0, 150], [1, 0.96, 1]);
    const nextYOffset = useTransform(x, [-150, 0, 150], [0, 12, 0]);

    const controls = useAnimation();

    // Reset positioning values
    const resetMotion = () => {
        x.set(0);
        y.set(0);
    };

    // Drag End handler
    const handleDragEnd = async (_event: MouseEvent | TouchEvent | PointerEvent, _info: PanInfo) => {
        const threshold = 120;
        const ax = Math.abs(x.get());
        const ay = Math.abs(y.get());

        if (ax > ay) {
            // Horizontal swipe
            if (x.get() > threshold) {
                // Swipe Right -> Save
                await controls.start({ x: 450, opacity: 0, transition: { duration: 0.22 } });
                onSwipe(activeCard!.id, 'right');
                setCurrentIndex(prev => prev - 1);
                resetMotion();
            } else if (x.get() < -threshold) {
                // Swipe Left -> Pass
                await controls.start({ x: -450, opacity: 0, transition: { duration: 0.22 } });
                onSwipe(activeCard!.id, 'left');
                setCurrentIndex(prev => prev - 1);
                resetMotion();
            } else {
                // Snap back
                controls.start({ x: 0, y: 0, rotate: 0, transition: { type: 'spring', stiffness: 220, damping: 18 } });
            }
        } else {
            // Vertical swipe
            if (y.get() < -threshold) {
                // Swipe Up -> View AI Story
                await controls.start({ y: -450, opacity: 0, transition: { duration: 0.22 } });
                setSelectedDestination(activeCard);
                setShowStory(true);
                // snapback card so when they dismiss story, card is visible
                controls.set({ x: 0, y: 0, opacity: 1, rotate: 0 });
                resetMotion();
            } else if (y.get() > threshold) {
                // Swipe Down -> Similar places
                await controls.start({ y: 450, opacity: 0, transition: { duration: 0.22 } });
                setSelectedDestination(activeCard);
                setShowSimilar(true);
                // snapback
                controls.set({ x: 0, y: 0, opacity: 1, rotate: 0 });
                resetMotion();
            } else {
                // Snap back
                controls.start({ x: 0, y: 0, rotate: 0, transition: { type: 'spring', stiffness: 220, damping: 18 } });
            }
        }
    };

    // Programmatic handlers
    const handleLikeButton = React.useCallback(async () => {
        if (!activeCard) return;
        await controls.start({ x: 450, opacity: 0, rotate: 10, transition: { duration: 0.22 } });
        onSwipe(activeCard.id, 'right');
        setCurrentIndex(prev => prev - 1);
        resetMotion();
    }, [activeCard, controls, onSwipe, setCurrentIndex, resetMotion]);

    const handlePassButton = React.useCallback(async () => {
        if (!activeCard) return;
        await controls.start({ x: -450, opacity: 0, rotate: -10, transition: { duration: 0.22 } });
        onSwipe(activeCard.id, 'left');
        setCurrentIndex(prev => prev - 1);
        resetMotion();
    }, [activeCard, controls, onSwipe, setCurrentIndex, resetMotion]);

    const triggerReset = () => {
        startTransition(() => {
            setDeck(INITIAL_SWIPE_DESTINATIONS);
            setCurrentIndex(INITIAL_SWIPE_DESTINATIONS.length - 1);
            onReset();
            resetMotion();
        });
    };

    // Calculate Match affinity
    const matchPercent = useMemo(() => {
        if (!activeCard) return 85;
        if (profile.personality) {
            return calculateAffinityScore(profile.personality.scores, activeCard);
        }
        return 85 + (activeCard.priceRange * 3) + Math.round(activeCard.rating * 2);
    }, [profile.personality, activeCard]);

    // Find similar options (matching overlapping categories)
    const similarPlaces = useMemo(() => {
        if (!selectedDestination) return [];
        return INITIAL_SWIPE_DESTINATIONS.filter(d =>
            d.id !== selectedDestination.id &&
            d.categories.some(c => selectedDestination.categories.includes(c))
        );
    }, [selectedDestination]);

    React.useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!activeCard) return;
            if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
                return;
            }
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                handlePassButton();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                handleLikeButton();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedDestination(activeCard);
                setShowStory(true);
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedDestination(activeCard);
                setShowSimilar(true);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [activeCard, handlePassButton, handleLikeButton]);

    return (
        <div className="flex-1 flex flex-col justify-start max-w-md w-full mx-auto px-4 pb-24 pt-4 select-none relative overflow-hidden bg-white">

            {/* Brand Header */}
            <div className="flex justify-between items-center mb-6 mt-2 px-2 w-full">
                <NomadLogo showText size={40} />
                <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Live Deck
                </span>
            </div>

            {/* Main interactive sliding frame */}
            <div className="relative flex-1 min-h-[460px] flex items-center justify-center">
                {activeCard ? (
                    <>
                        {/* Background depth layout overlay */}
                        {currentIndex > 0 && (
                            <motion.div
                                style={{ scale: nextScale, y: nextYOffset }}
                                className="absolute w-full h-[470px] rounded-[32px] bg-white border border-slate-150 shadow-xs pointer-events-none translate-y-3 overflow-hidden flex flex-col"
                            >
                                <div className="w-full h-[310px] bg-slate-50 relative">
                                    <Image
                                        src={deck[currentIndex - 1].imageUrl}
                                        alt={deck[currentIndex - 1].imageAlt}
                                        fill
                                        sizes="(max-width: 450px) 100vw, 400px"
                                        className="object-cover opacity-60 filter blur-[2px]"
                                        loading="lazy"
                                    />
                                </div>
                            </motion.div>
                        )}

                        {/* Top Interactive sliding card */}
                        <motion.div
                            drag
                            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                            style={{ x, y, rotate }}
                            animate={controls}
                            onDragEnd={handleDragEnd}
                            whileDrag={{ scale: 1.01 }}
                            className="absolute w-full h-[470px] rounded-[32px] bg-white border border-slate-200 shadow-sm flex flex-col overflow-hidden z-10 cursor-grab active:cursor-grabbing"
                        >
                            {/* Media image layout */}
                            <div className="w-full h-[320px] bg-slate-50 relative overflow-hidden">
                                <Image
                                    src={activeCard.imageUrl}
                                    alt={activeCard.imageAlt}
                                    fill
                                    sizes="(max-width: 450px) 100vw, 400px"
                                    className="object-cover pointer-events-none"
                                    priority
                                />

                                {/* Overlaid Badges */}
                                <motion.div
                                    style={{ opacity: likeOpacity }}
                                    className="absolute top-6 left-6 rotate-[-12deg] border-[3px] border-black text-black font-black text-xs uppercase tracking-widest px-3 py-1 bg-white z-20 rounded-md"
                                >
                                    SAVE
                                </motion.div>

                                <motion.div
                                    style={{ opacity: nopeOpacity }}
                                    className="absolute top-6 right-6 rotate-[12deg] border-[3px] border-slate-400 text-slate-400 font-black text-xs uppercase tracking-widest px-3 py-1 bg-white z-20 rounded-md"
                                >
                                    PASS
                                </motion.div>

                                <motion.div
                                    style={{ opacity: storyOpacity }}
                                    className="absolute bottom-6 left-1/2 -translate-x-1/2 border-[3px] border-black text-black font-black text-xs uppercase tracking-widest px-4 py-1.5 bg-white z-20 rounded-md shadow-sm"
                                >
                                    AI STORY
                                </motion.div>

                                <motion.div
                                    style={{ opacity: similarOpacity }}
                                    className="absolute top-6 left-1/2 -translate-x-1/2 border-[3px] border-black text-black font-black text-xs uppercase tracking-widest px-4 py-1.5 bg-white z-20 rounded-md shadow-sm"
                                >
                                    SIMILAR PLACES
                                </motion.div>

                                {/* dynamic distance tag */}
                                <div className="absolute bottom-4 left-4 bg-black/85 backdrop-blur-xs text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full z-20 flex items-center gap-1">
                                    <MapPin className="h-3 w-3 text-white" /> {getDistanceText(activeCard.geoLocation.latitude, activeCard.geoLocation.longitude)}
                                </div>

                                {/* dynamic match % tag */}
                                <div className="absolute top-6 right-6 bg-white text-black text-[9px] font-black tracking-widest border border-slate-200 px-3 py-1 rounded-full z-20">
                                    {matchPercent}% AI MATCH
                                </div>
                            </div>

                            {/* textual core contents */}
                            <div className="p-6 flex-1 flex flex-col justify-between">
                                <div className="flex flex-col gap-1.5">
                                    <div className="flex justify-between items-baseline">
                                        <h2 className="text-2xl font-black text-black tracking-tight leading-none">{activeCard.name}</h2>
                                        <span className="text-xs text-slate-400 font-medium font-sans">{activeCard.country}</span>
                                    </div>

                                    {/* emotional hook */}
                                    <p className="text-[12px] font-black text-neutral-805 leading-snug tracking-tight">
                                        {getEmotionalHook(activeCard.id)}
                                    </p>

                                    <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                                        {activeCard.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </>
                ) : (
                    /* Empty Deck State */
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center text-center p-8 border border-dashed border-slate-200 rounded-[32px] bg-white w-full h-[470px] justify-between"
                    >
                        <div className="mt-12 flex flex-col items-center">
                            <div className="h-16 w-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 mb-4">
                                <Compass className="h-8 w-8 text-black" />
                            </div>
                            <h3 className="text-lg font-bold text-black tracking-tight">You’ve caught the horizon</h3>
                            <p className="text-xs text-slate-400 max-w-[240px] mt-2 leading-relaxed">
                                Gemini was studying your swipes. Jump to the <strong>Journal</strong> to see your generated travel personality matches.
                            </p>
                        </div>

                        <Button
                            onClick={triggerReset}
                            className="w-full max-w-[200px] border border-black bg-black text-white hover:bg-slate-900 rounded-xl py-3 text-xs font-bold transition-all mb-4"
                        >
                            Reset Swiping Deck
                        </Button>
                    </motion.div>
                )}
            </div>

            {/* Floating control buttons */}
            {activeCard && (
                <div className="flex justify-center items-center gap-6 mt-6">
                    <button
                        onClick={handlePassButton}
                        aria-label="Pass card"
                        className="h-12 w-12 rounded-full border border-slate-150 flex items-center justify-center hover:bg-slate-50 active:scale-95 transition-all text-slate-400 shadow-xs"
                    >
                        <X className="h-5 w-5 text-slate-500" />
                    </button>

                    <button
                        onClick={handleLikeButton}
                        aria-label="Save card"
                        className="h-14 w-14 rounded-full border border-black flex items-center justify-center bg-black text-white hover:bg-slate-900 active:scale-95 transition-all shadow-sm"
                    >
                        <Heart className="h-6 w-6 fill-white text-white" />
                    </button>

                    <button
                        onClick={triggerReset}
                        disabled={swipeHistoryKeys.length === 0}
                        aria-label="Reset collection"
                        className="h-12 w-12 rounded-full border border-slate-150 flex items-center justify-center hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white active:scale-95 transition-all text-black shadow-xs"
                    >
                        <Undo2 className="h-5 w-5" />
                    </button>
                </div>
            )}

            {/* Keyboard Shortcuts Guidance */}
            {activeCard && (
                <div
                    aria-label="Keyboard swiping controls documentation"
                    className="text-[10px] text-slate-400 font-mono text-center mt-5 select-none"
                >
                    Shortcuts: ← Pass | Save → | ↑ Folklore | ↓ Similars
                </div>
            )}

            {/* 1. Modal Drawer: Swipe Up -> AI Story narrative (Apple Books design) */}
            {showStory && selectedDestination && (
                <motion.div
                    initial={{ opacity: 0, y: 70 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute inset-0 bg-white z-50 flex flex-col p-6 overflow-y-auto"
                >
                    <div className="flex justify-between items-center mb-6">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-405">
                            AI Cultural Snapshot
                        </span>
                        <button
                            onClick={() => {
                                setShowStory(false);
                                setSelectedDestination(null);
                            }}
                            className="text-xs font-bold text-black border border-slate-200 px-3 py-1 rounded-full hover:bg-slate-50 transition-all"
                        >
                            Resume Swiping
                        </button>
                    </div>

                    <h2 className="text-2xl font-black text-black tracking-tight">{selectedDestination.name} Folklore</h2>
                    <p className="text-xs text-slate-500 mt-1 capitalize">{selectedDestination.country} / Best in {selectedDestination.bestTimeToVisit}</p>

                    <hr className="my-5 border-slate-100" />

                    <div className="flex flex-col gap-6 text-slate-700 leading-relaxed font-sans text-xs">
                        <div>
                            <h3 className="font-extrabold text-[11px] uppercase text-black tracking-wider mb-2 flex items-center gap-1.5">
                                <Award className="h-4 w-4" /> {selectedDestination.culturalStory.title}
                            </h3>
                            <p className="bg-slate-50 p-4 border border-slate-100 leading-relaxed rounded-2xl">
                                {selectedDestination.culturalStory.narrative}
                            </p>
                        </div>

                        {selectedDestination.culturalStory.historicalContext && (
                            <div>
                                <h4 className="font-extrabold text-[11px] uppercase tracking-wider mb-1 flex items-center gap-1.5 text-black">
                                    <Clock className="h-4 w-4" /> Historical Heritage
                                </h4>
                                <p className="leading-relaxed pl-1 text-[11px]">
                                    {selectedDestination.culturalStory.historicalContext}
                                </p>
                            </div>
                        )}

                        {selectedDestination.culturalStory.culturalEtiquetteHints && (
                            <div className="border border-slate-100 p-5 rounded-[24px]">
                                <h4 className="font-extrabold text-[11px] text-black uppercase tracking-wider mb-3">
                                    Local Etiquette Guides
                                </h4>
                                <ul className="list-disc pl-4 flex flex-col gap-2 font-sans text-[11px] text-slate-650">
                                    {selectedDestination.culturalStory.culturalEtiquetteHints.map((hint, idx) => (
                                        <li key={idx}>{hint}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </motion.div>
            )}

            {/* 2. Modal Drawer: Swipe Down -> Similar places (Notion / Airbnb grid list) */}
            {showSimilar && selectedDestination && (
                <motion.div
                    initial={{ opacity: 0, y: -70 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute inset-0 bg-white z-50 flex flex-col p-6 overflow-y-auto"
                >
                    <div className="flex justify-between items-center mb-6">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                            EXPLORE INSIGHTS
                        </span>
                        <button
                            onClick={() => {
                                setShowSimilar(false);
                                setSelectedDestination(null);
                            }}
                            className="text-xs font-bold text-black border border-slate-200 px-3 py-1 rounded-full hover:bg-slate-50 transition-all"
                        >
                            Resume Swiping
                        </button>
                    </div>

                    <h2 className="text-2xl font-black text-black tracking-tight">Places like {selectedDestination.name}</h2>
                    <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">
                        Overlapping categories: {selectedDestination.categories.join(' & ')}
                    </p>

                    <hr className="my-5 border-slate-100" />

                    {/* similar list grid */}
                    <div className="flex flex-col gap-4">
                        {similarPlaces.length > 0 ? (
                            similarPlaces.map(place => (
                                <div
                                    key={place.id}
                                    className="flex gap-4 p-4 border border-slate-100 rounded-3xl items-center bg-white"
                                >
                                    <div className="h-16 w-16 bg-slate-50 rounded-2xl overflow-hidden shrink-0 relative">
                                        <Image
                                            src={place.imageUrl}
                                            alt={place.imageAlt}
                                            fill
                                            sizes="64px"
                                            className="object-cover"
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="flex-1 flex flex-col gap-1 min-w-0">
                                        <div className="flex justify-between items-baseline">
                                            <h4 className="text-sm font-bold text-black truncate">{place.name}</h4>
                                            <span className="text-[10px] text-slate-400 shrink-0 font-mono">{place.country}</span>
                                        </div>
                                        <p className="text-[11px] text-slate-500 line-clamp-1 italic">&ldquo;{place.tagline}&rdquo;</p>
                                        <div className="flex gap-1.5 mt-1">
                                            {place.categories.slice(0, 2).map((cat, i) => (
                                                <span key={i} className="text-[8px] font-bold uppercase tracking-wider bg-slate-50 px-1.5 py-0.5 rounded text-neutral-500 border border-slate-100">
                                                    {cat}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="py-20 text-center border border-dashed border-slate-150 rounded-3xl bg-slate-50/50">
                                <span className="text-xs text-slate-400">No other destinations matched categories overlap.</span>
                            </div>
                        )}
                    </div>
                </motion.div>
            )}

        </div>
    );
}
export default DiscoverScreen;
