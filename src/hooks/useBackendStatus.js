import { useEffect, useState } from 'react';

// The backend is hosted on Render's free tier and sleeps after inactivity.
// Waking it takes about a minute, so we ping /api/health and report:
//   'checking' – first ping in flight (don't show anything yet)
//   'waking'   – no healthy answer within the grace period; keep retrying
//   'up'       – backend answered ok
const GRACE_PERIOD_MS = 3000;
const ATTEMPT_TIMEOUT_MS = 10000;
const RETRY_DELAY_MS = 3000;
const SLOW_AFTER_MS = 3 * 60 * 1000;

const isHealthy = async (signal) => {
    try {
        const response = await fetch('/api/health', {
            signal,
            cache: 'no-store',
        });

        if (!response.ok) return false;

        const body = await response.json();

        return body?.ok === true;
    } catch {
        return false;
    }
};

export default function useBackendStatus() {
    const [status, setStatus] = useState('checking');
    const [isSlow, setIsSlow] = useState(false);

    useEffect(() => {
        let cancelled = false;
        let attemptController = null;
        let retryTimer = null;

        const graceTimer = setTimeout(() => {
            setStatus((current) => (current === 'checking' ? 'waking' : current));
        }, GRACE_PERIOD_MS);

        const slowTimer = setTimeout(() => {
            if (!cancelled) setIsSlow(true);
        }, SLOW_AFTER_MS);

        const check = async () => {
            attemptController = new AbortController();

            const attemptTimer = setTimeout(
                () => attemptController.abort(),
                ATTEMPT_TIMEOUT_MS,
            );

            const healthy = await isHealthy(attemptController.signal);

            clearTimeout(attemptTimer);

            if (cancelled) return;

            if (healthy) {
                clearTimeout(graceTimer);
                clearTimeout(slowTimer);
                setStatus('up');
                return;
            }

            retryTimer = setTimeout(check, RETRY_DELAY_MS);
        };

        check();

        return () => {
            cancelled = true;
            clearTimeout(graceTimer);
            clearTimeout(slowTimer);
            clearTimeout(retryTimer);
            attemptController?.abort();
        };
    }, []);

    return { status, isSlow };
}
