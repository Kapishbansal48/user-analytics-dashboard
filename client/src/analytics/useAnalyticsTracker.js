import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import {
    trackPageVisit,
    trackPageExit,
} from '../services/api';

const SESSION_TIMEOUT = 30 * 60 * 1000;

const getVisitorId = () => {
    let visitorId = localStorage.getItem('visitorId');

    if (!visitorId) {
        visitorId = crypto.randomUUID();
        localStorage.setItem('visitorId', visitorId);
    }

    return visitorId;
};

const getSessionId = () => {
    let sessionId = sessionStorage.getItem('sessionId');
    const lastActivity = sessionStorage.getItem('lastActivity');

    const isExpired =
        !lastActivity ||
        Date.now() - Number(lastActivity) > SESSION_TIMEOUT;

    if (!sessionId || isExpired) {
        sessionId = crypto.randomUUID();
        sessionStorage.setItem('sessionId', sessionId);
    }

    sessionStorage.setItem('lastActivity', Date.now().toString());

    return sessionId;
};

const getEntrySource = () => {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source');

    if (utmSource) return utmSource;

    const referrer = document.referrer;

    if (!referrer) return 'direct';

    try {
        const referrerHost = new URL(referrer).hostname;
        const currentHost = window.location.hostname;

        if (referrerHost === currentHost) return 'internal';

        if (
            referrerHost.includes('google.') ||
            referrerHost.includes('bing.') ||
            referrerHost.includes('yahoo.')
        ) {
            return 'organic_search';
        }

        return 'referral';
    } catch {
        return 'unknown';
    }
};

const useAnalyticsTracker = () => {
    const location = useLocation();
    const previousPage = useRef(null);
    const entrySource = useRef(null);

    useEffect(() => {
        const visitorId = getVisitorId();
        const sessionId = getSessionId();
        const currentPage = location.pathname;

        if (entrySource.current === null) {
            entrySource.current = getEntrySource();
        }

        const enteredAt = new Date();

        let visitSaved = false;
        let exitRequestedAt = null;
        let exitSent = false;

        const sendExit = () => {
            if (!exitRequestedAt || !visitSaved || exitSent) return;

            exitSent = true;

            const durationSeconds = Math.max(
                0,
                Math.round(
                    (exitRequestedAt.getTime() - enteredAt.getTime()) / 1000
                )
            );

            trackPageExit({
                sessionId,
                page: currentPage,
                exitedAt: exitRequestedAt.toISOString(),
                durationSeconds,
            }).catch((error) => {
                console.error(
                    'Page exit tracking failed:',
                    error.response?.data || error.message
                );
            });
        };

        // Save page visit first
        trackPageVisit({
            visitorId,
            sessionId,
            page: currentPage,
            previousPage: previousPage.current,
            entrySource: entrySource.current,
            enteredAt: enteredAt.toISOString(),
        })
            .then(() => {
                visitSaved = true;

                // Only send exit after visit is saved
                sendExit();
            })
            .catch((error) => {
                console.error(
                    'Page visit tracking failed:',
                    error.response?.data || error.message
                );
            });

        const handlePageExit = () => {
            if (exitRequestedAt) return;

            exitRequestedAt = new Date();
            sendExit();
        };

        window.addEventListener('pagehide', handlePageExit);

        return () => {
            handlePageExit();
            window.removeEventListener('pagehide', handlePageExit);
        };
    }, [location.pathname]);

    useEffect(() => {
        previousPage.current = location.pathname;
    }, [location.pathname]);
};

export default useAnalyticsTracker;
