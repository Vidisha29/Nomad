/**
 * File: hooks/useSwipe.ts
 * Description: Custom hook for managing swipe queues, kinetics/gesture callbacks, and accessibility keyboard swiping.
 * Author: Staff UX & Architecture Engineer
 */

import { useState, useCallback, useEffect } from 'react';
import { Destination, SwipeDirection } from '../types';
import { ScreenReaderAnnouncer } from '../utils';

interface UseSwipeProps {
    destinations: Destination[];
    onSwipe?: (destinationId: string, direction: SwipeDirection) => void;
    onFinished?: () => void;
}

export function useSwipe({ destinations, onSwipe, onFinished }: UseSwipeProps) {
    const [currentIndex, setCurrentIndex] = useState<number>(destinations.length - 1);
    const [history, setHistory] = useState<string[]>([]);

    // Reset index when cards change
    useEffect(() => {
        setCurrentIndex(destinations.length - 1);
        setHistory([]);
    }, [destinations]);

    const currentCard = currentIndex >= 0 ? destinations[currentIndex] : null;

    const performSwipe = useCallback(
        (direction: SwipeDirection) => {
            if (currentIndex < 0 || !currentCard) return;

            const swipedId = currentCard.id;
            const swipedName = currentCard.name;

            // Track history for undos if needed
            setHistory((prev) => [...prev, swipedId]);

            // Announce direction via screen reader
            const directionWord = direction === 'right' ? 'Matched with' : 'Passed on';
            ScreenReaderAnnouncer.announce(`${directionWord} ${swipedName}.`);

            // Invoke listener
            if (onSwipe) {
                onSwipe(swipedId, direction);
            }

            // Decrement stack
            const nextIndex = currentIndex - 1;
            setCurrentIndex(nextIndex);

            if (nextIndex < 0 && onFinished) {
                onFinished();
            }
        },
        [currentIndex, currentCard, onSwipe, onFinished]
    );

    const resetStack = useCallback(() => {
        setCurrentIndex(destinations.length - 1);
        setHistory([]);
        ScreenReaderAnnouncer.announce('Resetting travel swipe deck.');
    }, [destinations]);

    return {
        currentIndex,
        currentCard,
        history,
        swipeLeft: useCallback(() => performSwipe('left'), [performSwipe]),
        swipeRight: useCallback(() => performSwipe('right'), [performSwipe]),
        reset: resetStack
    };
}
export default useSwipe;
