import { useEffect, useState } from 'react';
import { getDashboardAnalytics } from '../services/api';
import ActiveUsers from '../components/ActiveUsers';

function Dashboard() {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

//     console.log('FULL ANALYTICS:', analytics);
// console.log('NAVIGATION STATS:', navigationStats);
// console.log('SOURCE STATS:', sourceStats);

    useEffect(() => {
    let isMounted = true;

    const fetchAnalytics = async () => {
        try {
            const result = await getDashboardAnalytics();

            if (isMounted) {
                setAnalytics(result.data);
                setError('');
            }
        } catch (err) {
            console.error('Dashboard analytics error:', err);

            if (isMounted) {
                setError('Unable to load dashboard analytics.');
            }
        } finally {
            if (isMounted) {
                setLoading(false);
            }
        }
    };

    // Fetch immediately when dashboard opens
    fetchAnalytics();

    // Automatically refresh every 30 seconds
    const intervalId = setInterval(fetchAnalytics, 30000);

    return () => {
        isMounted = false;
        clearInterval(intervalId);
    };
}, []);

// useEffect(() => {
    //     const fetchAnalytics = async () => {
    //         try {
    //             const result = await getDashboardAnalytics();
    //             setAnalytics(result.data);
    //             setError('');
    //         } catch (err) {
    //             console.error('Dashboard error:', err);
    //             setError('Unable to load analytics. Please check your backend.');
    //         } finally {
    //             setLoading(false);
    //         }
    //     };

    //     fetchAnalytics();
    // }, []);

    const refreshAnalytics = async () => {
    try {
        setLoading(true);
        setError('');

        const result = await getDashboardAnalytics();
        setAnalytics(result.data);
    } catch (err) {
        console.error('Dashboard refresh error:', err);
        setError('Unable to refresh analytics.');
    } finally {
        setLoading(false);
    }
};

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                Loading dashboard...
            </div>
        );
    }

    if (error || !analytics) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="rounded-xl bg-red-50 p-8 text-center">
                    <p className="font-semibold text-red-600">
                        {error || 'No analytics data available.'}
                    </p>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

const {
    overview,
    pageStats = [],
    navigationStats = [],
    sourceStats = [],
} = analytics;

console.log('FULL ANALYTICS:', analytics);
console.log('NAVIGATION STATS:', navigationStats);
console.log('SOURCE STATS:', sourceStats);

    const cards = [
        {
            title: 'Total Page Views',
            value: overview.totalPageViews ?? 0,
            icon: '👁️',
            color: 'bg-blue-50',
        },
        {
            title: 'Unique Visitors',
            value: overview.uniqueVisitors ?? 0,
            icon: '👥',
            color: 'bg-purple-50',
        },
        {
            title: 'Total Sessions',
            value: overview.totalSessions ?? 0,
            icon: '📊',
            color: 'bg-orange-50',
        },
        {
            title: 'Average Time',
            value: `${overview.averageDurationSeconds ?? 0}s`,
            icon: '⏱️',
            color: 'bg-green-50',
        },
        {
            title: 'Bounce Rate',
            value: `${overview.bounceRate ?? 0}%`,
            icon: '↗️',
            color: 'bg-rose-50',
        },
    ];

    const maxVisits = Math.max(
        ...pageStats.map(item => item.totalVisits || 0),
        1
    );

    const maxSourceCount = Math.max(
        ...sourceStats.map(item => item.count || 0),
        1
    );

    return (
        <div className="min-h-screen bg-slate-100 px-4 py-10 sm:px-8">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                            Analytics Overview
                        </p>
                        <h1 className="mt-2 text-3xl font-bold text-slate-900">
                            Website Dashboard
                        </h1>
                        <p className="mt-2 text-slate-500">
                            Monitor website performance and visitor activity.
                        </p>
                    </div>

                    <ActiveUsers />
                    <button
                        onClick={refreshAnalytics}
                        disabled={loading}
                        className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                    >
                        {loading ? 'Refreshing...' : '↻ Refresh Analytics'}
                    </button>
                </div>

                {/* Overview Cards */}
                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    {cards.map(card => (
                        <div
                            key={card.title}
                            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <p className="text-sm font-medium text-slate-500">
                                    {card.title}
                                </p>
                                <div className={`rounded-xl p-3 text-2xl ${card.color}`}>
                                    {card.icon}
                                </div>
                            </div>

                            <h2 className="mt-5 text-3xl font-bold text-slate-900">
                                {card.value}
                            </h2>
                        </div>
                    ))}
                </div>

                {/* Page Statistics and Traffic Sources */}
                <div className="mt-8 grid gap-8 lg:grid-cols-2">

                    {/* Most Visited Pages */}
                    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900">
                            Most Visited Pages
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Page views across your website.
                        </p>

                        <div className="mt-8 space-y-6">
                            {pageStats.length === 0 ? (
                                <p className="text-slate-400">
                                    No page data available yet.
                                </p>
                            ) : (
                                pageStats.map(item => (
                                    <div key={item.page}>
                                        <div className="mb-2 flex justify-between gap-3 text-sm">
                                            <span className="font-medium text-slate-700">
                                                {item.page}
                                            </span>
                                            <span className="font-semibold text-slate-900">
                                                {item.totalVisits} views
                                            </span>
                                        </div>

                                        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                                            <div
                                                className="h-full rounded-full bg-blue-600"
                                                style={{
                                                    width: `${(item.totalVisits / maxVisits) * 100}%`,
                                                }}
                                            />
                                        </div>

                                        <p className="mt-1 text-xs text-slate-400">
                                            Average time: {item.averageDurationSeconds}s
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>

                    {/* Traffic Sources */}
                    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900">
                            Traffic Sources
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Where your visitors come from.
                        </p>

                        <div className="mt-8 space-y-6">
                            {sourceStats.length === 0 ? (
                                <p className="text-slate-400">
                                    No traffic data available yet.
                                </p>
                            ) : (
                                sourceStats.map(item => (
                                    <div key={item.source}>
                                        <div className="mb-2 flex justify-between text-sm">
                                            <span className="font-medium capitalize text-slate-700">
                                                {item.source}
                                            </span>
                                            <span className="font-semibold text-slate-900">
                                                {item.count}
                                            </span>
                                        </div>

                                        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                                            <div
                                                className="h-full rounded-full bg-indigo-500"
                                                style={{
                                                    width: `${(item.count / maxSourceCount) * 100}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>
                </div>

                {/* Navigation Flow */}
                <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-bold text-slate-900">
                        Visitor Navigation Flow
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Understand how visitors move between pages.
                    </p>

                    <div className="mt-6 overflow-x-auto">
                        {navigationStats.length === 0 ? (
                            <p className="text-slate-400">
                                No navigation data available yet.
                            </p>
                        ) : (
                            <table className="w-full min-w-96 text-left">
                                <thead>
                                    <tr className="border-b text-sm text-slate-500">
                                        <th className="px-4 py-3">From Page</th>
                                        <th className="px-4 py-3">To Page</th>
                                        <th className="px-4 py-3">Transitions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {navigationStats.map((item, index) => (
                                        <tr
                                            key={`${item.from}-${item.to}-${index}`}
                                            className="border-b last:border-0"
                                        >
                                            <td className="px-4 py-4 font-medium text-slate-700">
                                                {item.from}
                                            </td>
                                            <td className="px-4 py-4 font-medium text-blue-600">
                                                {item.to}
                                            </td>
                                            <td className="px-4 py-4 font-semibold text-slate-900">
                                                {item.count}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </section>

            </div>
        </div>
    );
}

export default Dashboard;
