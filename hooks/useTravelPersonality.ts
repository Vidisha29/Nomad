/**
 * File: hooks/useTravelPersonality.ts
 * Description: Custom Hook syncing profile states, computing dynamic affinity metrics, and integrating AI classifications.
 * Author: Staff UX & Architecture Engineer
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { UserProfile, SwipeEvent, SwipeDirection, TravelPersonality } from '../types';
import { MockAIService } from '../services';

const STORAGE_KEY = 'echo_travel_profile';

const INITIAL_PROFILE: UserProfile = {
    id: 'guest_user_1',
    name: 'Wanderer',
    currentCity: 'New York',
    swipeHistory: [],
    preferences: {
        budgetTierPreference: 'any',
        tripDurationDays: 7,
        companions: 'solo'
    },
    onboardingCompleted: false,
    createdAt: new Date().toISOString()
};

export function useTravelPersonality() {
    const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
    const [loading, setLoading] = useState<boolean>(true);

    // Initialize service layer (could be injected in production container)
    const aiService = useMemo(() => new MockAIService(), []);

    // Hydrate profile from localStorage on client-mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                setProfile(JSON.parse(saved));
            }
        } catch (e) {
            console.error('Failed to load travel profile from storage:', e);
        } finally {
            setLoading(false);
        }
    }, []);

    // Save profile helper
    const saveProfile = useCallback((updated: UserProfile) => {
        setProfile(updated);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch (e) {
            console.error('Failed to save travel profile to storage:', e);
        }
    }, []);

    // Register a swipe action and trigger background personality re-evaluation
    const registerSwipe = useCallback(
        async (destinationId: string, direction: SwipeDirection, timeSpentMs: number = 500) => {
            const newSwipe: SwipeEvent = {
                destinationId,
                direction,
                timestamp: new Date().toISOString(),
                timeSpentMs
            };

            const updatedHistory = [...profile.swipeHistory, newSwipe];

            // Re-evaluate personality vector from the new history
            try {
                const computedPersonality = await aiService.evaluatePersonalityFromHistory(updatedHistory);
                const updatedProfile: UserProfile = {
                    ...profile,
                    swipeHistory: updatedHistory,
                    personality: computedPersonality
                };
                saveProfile(updatedProfile);
            } catch (err) {
                console.error('AIEvaluatePersonalityError reverting to local cache', err);
                const updatedProfile: UserProfile = {
                    ...profile,
                    swipeHistory: updatedHistory
                };
                saveProfile(updatedProfile);
            }
        },
        [profile, saveProfile, aiService]
    );

    // Complete onboarding
    const completeOnboarding = useCallback((name: string, preferences: UserProfile['preferences'], currentCity: string = 'New York') => {
        const updatedModel: UserProfile = {
            ...profile,
            name,
            currentCity,
            preferences,
            onboardingCompleted: true
        };
        saveProfile(updatedModel);
    }, [profile, saveProfile]);

    // Reset progress
    const resetProfile = useCallback(() => {
        saveProfile(INITIAL_PROFILE);
    }, [saveProfile]);

    return {
        profile,
        loading,
        personality: profile.personality,
        registerSwipe,
        completeOnboarding,
        resetProfile
    };
}

export default useTravelPersonality;
