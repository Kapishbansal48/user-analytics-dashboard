const express = require('express');

const {
    trackPageVisit,
    trackPageExit,
    getDashboardAnalytics
} = require('../controllers/analytics.controller');

const router = express.Router();

router.post('/page-visit', trackPageVisit);

router.post('/page-exit', trackPageExit);

router.get('/dashboard', getDashboardAnalytics);

module.exports = router;