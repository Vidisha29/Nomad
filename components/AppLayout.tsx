"use client";

/**
 * File: components/AppLayout.tsx
 * Description: Core Shell layout matching Apple Human Interface Guidelines and holding Bottom Navigation viewport.
 * Author: Staff UX & Architecture Engineer
 */

import React, { useState } from 'react';
import { Compass, Feather, Aperture, BookMarked, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTravelPersonality } from '@/hooks/useTravelPersonality';
import dynamic from 'next/dynamic';

const DiscoverScreen = dynamic(() => import('./DiscoverScreen').then(mod => mod.DiscoverScreen), {
    loading: () => <div className="flex-1 flex items-center justify-center min-h-[400px] w-full"><div className="h-6 w-6 rounded-full border-2 border-black border-t-transparent animate-spin" /></div>
});

const StoriesScreen = dynamic(() => import('./StoriesScreen').then(mod => mod.StoriesScreen), {
    loading: () => <div className="flex-1 flex items-center justify-center min-h-[400px] w-full"><div className="h-6 w-6 rounded-full border-2 border-black border-t-transparent animate-spin" /></div>
});

const CaptureScreen = dynamic(() => import('./CaptureScreen').then(mod => mod.CaptureScreen), {
    loading: () => <div className="flex-1 flex items-center justify-center min-h-[400px] w-full"><div className="h-6 w-6 rounded-full border-2 border-black border-t-transparent animate-spin" /></div>
});

const JournalScreen = dynamic(() => import('./JournalScreen').then(mod => mod.JournalScreen), {
    loading: () => <div className="flex-1 flex items-center justify-center min-h-[400px] w-full"><div className="h-6 w-6 rounded-full border-2 border-black border-t-transparent animate-spin" /></div>
});

const ProfileScreen = dynamic(() => import('./ProfileScreen').then(mod => mod.ProfileScreen), {
    loading: () => <div className="flex-1 flex items-center justify-center min-h-[400px] w-full"><div className="h-6 w-6 rounded-full border-2 border-black border-t-transparent animate-spin" /></div>
});

type TabId = 'discover' | 'stories' | 'capture' | 'journal' | 'profile';

export function AppLayout() {
    const [activeTab, setActiveTab] = useState<TabId>('discover');

    // Hydrate user travel profile and history hooks
    const { profile, registerSwipe, completeOnboarding, resetProfile } = useTravelPersonality();

    const renderActiveScreen = () => {
        switch (activeTab) {
            case 'discover':
                return (
                    <DiscoverScreen
                        profile={profile}
                        onSwipe={(id, dir) => registerSwipe(id, dir, 1200)}
                        onReset={resetProfile}
                    />
                );
            case 'stories':
                return <StoriesScreen />;
            case 'capture':
                return (
                    <CaptureScreen
                        likedDestinationIds={profile.swipeHistory
                            .filter(s => s.direction === 'right')
                            .map(s => s.destinationId)
                        }
                    />
                );
            case 'journal':
                return <JournalScreen profile={profile} />;
            case 'profile':
                return (
                    <ProfileScreen
                        profile={profile}
                        completeOnboarding={completeOnboarding}
                        resetProfile={resetProfile}
                    />
                );
        }
    };

    const navItems = [
        { id: 'discover' as const, label: 'Discover', icon: Compass },
        { id: 'stories' as const, label: 'Stories', icon: Feather },
        { id: 'capture' as const, label: 'Capture', icon: Aperture },
        { id: 'journal' as const, label: 'Journal', icon: BookMarked },
        { id: 'profile' as const, label: 'Profile', icon: User }
    ];

    return (
        <div className="min-h-screen bg-white text-black flex flex-col items-center justify-start overflow-hidden">

            {/* Mobile-first main frame viewport */}
            <div className="flex-1 w-full max-w-md bg-white flex flex-col min-h-screen relative shadow-none border-x border-slate-50">

                {/* Main interactive screen scrollbox wrapper */}
                <div className="flex-1 overflow-y-auto w-full">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                            className="w-full min-h-full flex flex-col justify-start"
                        >
                            {renderActiveScreen()}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Global Bottom Navigation bar (Apple Human Interface Guidelines styled) */}
                <nav
                    aria-label="Primary bottom navigation"
                    className="absolute bottom-0 left-0 right-0 h-[76px] bg-white/94 backdrop-blur-lg border-t border-slate-100 flex items-center justify-around px-4 z-40 pb-3"
                >
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeTab === item.id;

                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                aria-current={isActive ? 'page' : undefined}
                                className="flex flex-col items-center gap-1 py-1.5 px-3 rounded-full hover:bg-slate-50 transition-all shrink-0 relative"
                            >
                                <Icon
                                    aria-hidden="true"
                                    className={`h-5.5 w-5.5 transition-colors duration-200 ${isActive ? 'text-black stroke-[2.2px]' : 'text-slate-400 stroke-[1.8px]'
                                        }`}
                                />
                                <span
                                    className={`text-[9px] uppercase tracking-wider font-extrabold transition-colors duration-200 ${isActive ? 'text-black' : 'text-slate-400'
                                        }`}
                                >
                                    {item.label}
                                </span>

                                {/* Dot under active tab */}
                                {isActive && (
                                    <motion.div
                                        layoutId="activeTabIndicatorDot"
                                        className="absolute -bottom-1 h-1 w-1 bg-black rounded-full"
                                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </button>
                        );
                    })}
                </nav>
            </div>
        </div>
    );
}
export default AppLayout;
