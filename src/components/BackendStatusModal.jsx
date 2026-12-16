import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

import useBackendStatus from '../hooks/useBackendStatus.js';
import styles from '../styles/BackendStatusModal.module.css';

export default function BackendStatusModal() {
    const { status, isSlow } = useBackendStatus();
    const wasWaking = useRef(false);

    useEffect(() => {
        if (status === 'waking') {
            wasWaking.current = true;
        }

        // Pages that fetched while the backend was asleep are showing
        // failed/empty states, so reload once it's back.
        if (status === 'up' && wasWaking.current) {
            window.location.reload();
        }
    }, [status]);

    if (status !== 'waking') return null;

    return createPortal(
        <div className={styles.backdrop}>
            <div
                className={styles.modal}
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="backend-status-title"
                aria-describedby="backend-status-text"
            >
                <div className={styles.icon} aria-hidden="true">!</div>

                <h2 id="backend-status-title">
                    Our server is waking up
                </h2>

                <p id="backend-status-text" aria-live="polite">
                    {isSlow
                        ? 'This is taking longer than expected. Please try refreshing the page.'
                        : 'The backend has been asleep due to inactivity and is starting back up. This usually takes about a minute. The page will be ready automatically.'}
                </p>

                <div className={styles.spinner} aria-hidden="true" />
            </div>
        </div>,
        document.body,
    );
}
