"use client";

/**
 * File: components/StoriesScreen.tsx
 * Description: Immersive cultural reader presenting local folklore, secrets, and etiquette.
 * Author: Staff UX & Architecture Engineer
 */

import React, { useState } from 'react';
import { BookOpen, Search, ArrowRight, MapPin, Feather } from 'lucide-react';
import { INITIAL_SWIPE_DESTINATIONS } from '@/constants/destinations';
import { Destination, TravelCategory } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export function StoriesScreen() {
    const [selectedStory, setSelectedStory] = useState<Destination | null>(null);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [selectedTag, setSelectedTag] = useState<string>('all');

    // Compute Tags
    const allTags = ['all', 'culture', 'history', 'adventure', 'nature', 'culinary'];

    const filteredDestinations = INITIAL_SWIPE_DESTINATIONS.filter(dest => {
        const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            dest.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
            dest.culturalStory.title.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesTag = selectedTag === 'all' || dest.categories.includes(selectedTag as TravelCategory);

        return matchesSearch && matchesTag;
    });

    return (
        <div className="flex-1 flex flex-col justify-start max-w-md w-full mx-auto px-4 pb-24 pt-4 bg-white relative">
            <AnimatePresence>
                {!selectedStory ? (
                    /* Normal List Screen */
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex flex-col gap-6"
                    >
                        {/* Header */}
                        <div className="flex flex-col px-2 mt-2">
                            <h1 className="text-3xl font-extrabold tracking-tight text-black flex items-center gap-2">
                                Stories <Feather className="h-6 w-6 text-black" />
                            </h1>
                            <p className="text-[13px] text-slate-500 mt-1 uppercase tracking-widest font-semibold">
                                Explore local lore & cultural wisdom
                            </p>
                        </div>

                        {/* Seek Bar */}
                        <div className="relative">
                            <Search className="absolute left-4 top-[13px] h-4 w-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search traditions, cities, or folklore..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 pl-11 pr-4 text-xs font-medium placeholder-slate-400 focus:outline-none focus:border-slate-350 focus:bg-white transition-all text-black"
                                id="stories-search-input"
                            />
                        </div>

                        {/* Category Tags */}
                        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hidden">
                            {allTags.map((tag) => (
                                <button
                                    key={tag}
                                    onClick={() => setSelectedTag(tag)}
                                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider shrink-0 border transition-all ${selectedTag === tag
                                        ? 'bg-black border-black text-white'
                                        : 'bg-slate-50 border-slate-150 text-slate-505 hover:bg-slate-100'
                                        }`}
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>

                        {/* Stories Grid */}
                        <div className="flex flex-col gap-4">
                            {filteredDestinations.length > 0 ? (
                                filteredDestinations.map((dest) => (
                                    <div
                                        key={dest.id}
                                        onClick={() => setSelectedStory(dest)}
                                        className="group border border-slate-100 rounded-3xl overflow-hidden hover:border-slate-205 transition-all cursor-pointer bg-white"
                                    >
                                        <div className="w-full h-44 bg-slate-100 relative overflow-hidden">
                                            <Image
                                                src={dest.imageUrl}
                                                alt={dest.imageAlt}
                                                fill
                                                sizes="(max-width: 450px) 100vw, 400px"
                                                className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                                                loading="lazy"
                                            />
                                            <div className="absolute inset-0 bg-black/10 z-10" />
                                        </div>

                                        <div className="p-5 flex flex-col gap-2">
                                            <div className="flex justify-between items-center">
                                                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                                                    {dest.culturalStory.title}
                                                </span>
                                                <span className="text-[10px] text-slate-400 font-mono flex items-center gap-0.5">
                                                    <MapPin className="h-2.5 w-2.5" /> {dest.name}
                                                </span>
                                            </div>

                                            <h3 className="text-lg font-black text-black leading-tight tracking-tight group-hover:text-slate-805 transition-colors">
                                                Mystery of the {dest.culturalStory.title}
                                            </h3>

                                            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                                                {dest.culturalStory.narrative}
                                            </p>

                                            <div className="flex items-center gap-1 text-[11px] font-bold text-black mt-2 pt-2 border-t border-slate-50 group-hover:gap-2 transition-all">
                                                <span>Read Chapter</span>
                                                <ArrowRight className="h-3.5 w-3.5" />
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="py-20 text-center border border-dashed border-slate-200 rounded-3xl">
                                    <BookOpen className="h-8 w-8 text-slate-300 mx-auto mb-3" />
                                    <p className="text-xs text-slate-400">No folklore match description found.</p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                ) : (
                    /* Reader Screen Component */
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="flex flex-col min-h-screen pb-32"
                    >
                        {/* Nav Back Header */}
                        <div className="flex justify-between items-center py-4 border-b border-slate-50 sticky top-0 bg-white z-10">
                            <button
                                onClick={() => setSelectedStory(null)}
                                className="text-xs font-bold text-slate-500 hover:text-black py-1 pr-4 flex items-center gap-1.5"
                            >
                                ← Back to Index
                            </button>

                            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                                LORE JOURNAL
                            </span>
                        </div>

                        {/* Immersive Photo Header */}
                        <div className="w-full h-56 rounded-3xl overflow-hidden mt-6 bg-slate-50 relative">
                            <Image
                                src={selectedStory.imageUrl}
                                alt={selectedStory.imageAlt}
                                fill
                                sizes="(max-width: 450px) 100vw, 400px"
                                className="object-cover"
                                priority
                            />
                        </div>

                        {/* Main Reading area */}
                        <div className="mt-8 flex flex-col gap-6 max-w-prose mx-auto">
                            <div className="flex flex-col gap-1.5">
                                <span className="text-[10px] font-extrabold text-slate-450 uppercase tracking-widest">
                                    Cultural Legend of {selectedStory.name}
                                </span>
                                <h2 className="text-3xl font-black text-black tracking-tight leading-tight">
                                    {selectedStory.culturalStory.title}
                                </h2>
                                <div className="flex items-center gap-2 mt-2 text-xs text-slate-500 font-medium">
                                    <span>Author: Echo AI Matchmaker</span>
                                    <span>•</span>
                                    <span>{selectedStory.bestTimeToVisit}</span>
                                </div>
                            </div>

                            <hr className="border-slate-100/80 my-2" />

                            <div className="text-black font-sans leading-relaxed text-sm select-text flex flex-col gap-5">
                                <p className="first-letter:text-5xl first-letter:font-black first-letter:float-left first-letter:mr-3 first-letter:mt-1 leading-relaxed text-slate-700">
                                    {selectedStory.culturalStory.narrative}
                                </p>

                                {selectedStory.culturalStory.historicalContext && (
                                    <blockquote className="border-l-2 border-black pl-5 py-2 my-2 italic text-xs text-slate-505 bg-slate-50/50 rounded-r-2xl pr-4">
                                        <p className="font-semibold text-slate-800 not-italic uppercase tracking-widest text-[9px] mb-1 font-sans">Historical Heritage</p>
                                        {selectedStory.culturalStory.historicalContext}
                                    </blockquote>
                                )}

                                <h3 className="font-bold text-sm text-black mt-4 uppercase tracking-wider">Local Etiquette & Integrity</h3>

                                <p className="text-slate-650 text-xs">
                                    Connecting with {selectedStory.name} requires aligning with their local heritage. Here are key insights to keep in mind when exploring this destination:
                                </p>

                                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex flex-col gap-3 font-sans">
                                    {selectedStory.culturalStory.culturalEtiquetteHints?.map((hint, i) => (
                                        <div key={i} className="flex gap-2.5 items-start">
                                            <Feather className="h-4 w-4 text-black shrink-0 mt-0.5" />
                                            <span className="text-xs text-slate-600 leading-snug">{hint}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                                    <button
                                        onClick={() => setSelectedStory(null)}
                                        className="px-6 py-2.5 rounded-full border border-black hover:bg-black hover:text-white transition-all text-xs font-bold text-black"
                                    >
                                        Finished Reading
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
export default StoriesScreen;
