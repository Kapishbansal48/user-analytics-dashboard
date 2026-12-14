const Session = require('../models/Session');
const PageVisit = require('../models/PageVisit');

// Save a page visit
const trackPageVisit = async (req, res) => {
    try {
        const {
            sessionId,
            visitorId,
            page,
            previousPage,
            entrySource,
            enteredAt,
        } = req.body;

        // Validate required fields
        if (!sessionId || !visitorId || !page || !enteredAt) {
            return res.status(400).json({
                success: false,
                message: 'sessionId, visitorId, page and enteredAt are required',
            });
        }

        const visitTime = new Date(enteredAt);

        if (Number.isNaN(visitTime.getTime())) {
            return res.status(400).json({
                success: false,
                message: 'Invalid enteredAt date',
            });
        }

        // Create or update session
        await Session.findOneAndUpdate(
            { sessionId },
            {
                $setOnInsert: {
                    sessionId,
                    visitorId,
                    entrySource: entrySource || 'direct',
                    entryPage: page,
                    startedAt: visitTime,
                },
                $set: {
                    lastPage: page,
                    lastActivityAt: new Date(),
                },
            },
            {
                upsert: true,
                new: true,
                runValidators: true,
            }
        );

        // Save individual page visit
        const pageVisit = await PageVisit.create({
            sessionId,
            visitorId,
            page,
            previousPage: previousPage || null,
            entrySource: entrySource || 'direct',
            enteredAt: visitTime,
        });

        return res.status(201).json({
            success: true,
            message: 'Page visit tracked successfully',
            data: pageVisit,
        });

    } catch (error) {
        console.error('Track page visit error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to track page visit',
        });
    }
};


// Update page visit duration
const trackPageExit = async (req, res) => {
    try {
        const {
            sessionId,
            page,
            exitedAt,
            durationSeconds,
        } = req.body;

        if (
            !sessionId ||
            !page ||
            !exitedAt ||
            durationSeconds == null
        ) {
            return res.status(400).json({
                success: false,
                message: 'sessionId, page, exitedAt and durationSeconds are required',
            });
        }

        const exitTime = new Date(exitedAt);
        const duration = Number(durationSeconds);

        if (
            Number.isNaN(exitTime.getTime()) ||
            !Number.isFinite(duration) ||
            duration < 0
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid exit time or duration',
            });
        }

        const pageVisit = await PageVisit.findOneAndUpdate(
            {
                sessionId,
                page,
                exitedAt: null,
            },
            {
                $set: {
                    exitedAt: exitTime,
                    durationSeconds: duration,
                },
            },
            {
                new: true,
                runValidators: true,
                sort: { enteredAt: -1 },
            }
        );

        if (!pageVisit) {
            return res.status(404).json({
                success: false,
                message: 'Matching active page visit not found',
            });
        }

        await Session.findOneAndUpdate(
            { sessionId },
            {
                $set: {
                    lastActivityAt: exitTime,
                },
            }
        );

        return res.status(200).json({
            success: true,
            message: 'Page exit tracked successfully',
            data: pageVisit,
        });

    } catch (error) {
        console.error('Track page exit error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to track page exit',
        });
    }
};


// Get dashboard analytics
const getDashboardAnalytics = async (req, res) => {
    try {
        const [
            totalPageViews,
            uniqueVisitors,
            totalSessions,
            averageDuration,
            pageStats,
            navigationStats,
            sourceStats,
            singlePageSessions,
        ] = await Promise.all([

            // 1. Total page views
            PageVisit.countDocuments(),

            // 2. Unique visitors
            PageVisit.distinct('visitorId').then(
                ids => ids.length
            ),

            // 3. Total sessions
            Session.countDocuments(),

            // 4. Average time spent (completed visits only)
            PageVisit.aggregate([
                {
                    $match: {
                        exitedAt: { $ne: null },
                    },
                },
                {
                    $group: {
                        _id: null,
                        average: {
                            $avg: '$durationSeconds',
                        },
                    },
                },
            ]),

            // 5. Page-wise statistics
            PageVisit.aggregate([
                {
                    $group: {
                        _id: '$page',
                        totalVisits: {
                            $sum: 1,
                        },
                        completedVisits: {
                            $sum: {
                                $cond: [
                                    { $ne: ['$exitedAt', null] },
                                    1,
                                    0,
                                ],
                            },
                        },
                        averageDuration: {
                            $avg: {
                                $cond: [
                                    { $ne: ['$exitedAt', null] },
                                    '$durationSeconds',
                                    null,
                                ],
                            },
                        },
                    },
                },
                {
                    $sort: {
                        totalVisits: -1,
                    },
                },
            ]),

            // 6. Navigation flow
            PageVisit.aggregate([
                {
                    $match: {
                        previousPage: {
                            $ne: null,
                            $exists: true,
                        },
                    },
                },
                {
                    $match: {
                        $expr: {
                            $ne: ['$previousPage', '$page'],
                        },
                    },
                },
                {
                    $group: {
                        _id: {
                            from: '$previousPage',
                            to: '$page',
                        },
                        count: {
                            $sum: 1,
                        },
                    },
                },
                {
                    $sort: {
                        count: -1,
                    },
                },
            ]),

            // 7. Traffic sources (session-wise)
            Session.aggregate([
                {
                    $group: {
                        _id: '$entrySource',
                        count: {
                            $sum: 1,
                        },
                    },
                },
                {
                    $sort: {
                        count: -1,
                    },
                },
            ]),

            // 8. Single-page sessions (bounce calculation)
            Session.aggregate([
                {
                    $lookup: {
                        from: 'pagevisits',
                        localField: 'sessionId',
                        foreignField: 'sessionId',
                        as: 'visits',
                    },
                },
                {
                    $match: {
                        $expr: {
                            $eq: [
                                { $size: '$visits' },
                                1,
                            ],
                        },
                    },
                },
                {
                    $count: 'count',
                },
            ]),
        ]);

        // Calculate bounce rate
        const bounceCount = singlePageSessions[0]?.count || 0;

        const bounceRate = totalSessions > 0
            ? Math.round(
                (bounceCount / totalSessions) * 100
            )
            : 0;

        // Send dashboard response
        return res.status(200).json({
            success: true,

            data: {
                // Overview
                overview: {
                    totalPageViews,
                    uniqueVisitors,
                    totalSessions,
                    bounceRate,
                    averageDurationSeconds: Math.round(
                        averageDuration[0]?.average || 0
                    ),
                },

                // Page statistics
                pageStats: pageStats.map(item => ({
                    page: item._id,
                    totalVisits: item.totalVisits,
                    completedVisits: item.completedVisits,
                    averageDurationSeconds: Math.round(
                        item.averageDuration || 0
                    ),
                })),

                // Navigation statistics
                navigationStats: navigationStats.map(item => ({
                    from: item._id.from,
                    to: item._id.to,
                    count: item.count,
                })),

                // Traffic sources
                sourceStats: sourceStats.map(item => ({
                    source: item._id,
                    count: item.count,
                })),
            },
        });

    } catch (error) {
        console.error('Dashboard analytics error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch dashboard analytics',
        });
    }
};


module.exports = {
    trackPageVisit,
    trackPageExit,
    getDashboardAnalytics,
};
