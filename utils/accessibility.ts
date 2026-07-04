/**
 * File: utils/accessibility.ts
 * Description: Accessible notification systems and ARIA managers for clean screen reader support (WCAG compliant).
 * Author: Staff UX & Architecture Engineer
 */

/**
 * Dynamics announcer that updates a hidden aria-live region.
 * Useful for screen readers during fast Tinder-style swiping, announcing card titles or directions.
 */
export class ScreenReaderAnnouncer {
    private static liveRegionId = 'echo-aria-live-announcer';

    /**
     * Announce a text message to the screen reader.
     * @param message - The message text
     * @param politeness - Politeness level: 'polite' or 'assertive'
     */
    static announce(message: string, politeness: 'polite' | 'assertive' = 'polite'): void {
        if (typeof window === 'undefined') return;

        let liveEl = document.getElementById(this.liveRegionId);
        if (!liveEl) {
            liveEl = document.createElement('div');
            liveEl.id = this.liveRegionId;
            liveEl.style.position = 'absolute';
            liveEl.style.width = '1px';
            liveEl.style.height = '1px';
            liveEl.style.padding = '0';
            liveEl.style.margin = '-1px';
            liveEl.style.overflow = 'hidden';
            liveEl.style.clip = 'rect(0, 0, 0, 0)';
            liveEl.style.whiteSpace = 'nowrap';
            liveEl.style.border = '0';
            document.body.appendChild(liveEl);
        }

        // Configure live severity
        liveEl.setAttribute('aria-live', politeness);
        liveEl.setAttribute('aria-atomic', 'true');

        // Wipe and reset to fire accessibility events correctly
        liveEl.textContent = '';
        setTimeout(() => {
            if (liveEl) {
                liveEl.textContent = message;
            }
        }, 50);
    }
}
