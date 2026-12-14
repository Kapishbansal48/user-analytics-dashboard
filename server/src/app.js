const express = require('express');
const cors = require('cors');

const analyticsRoutes = require('./routes/analytics.routes');

const app = express();

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));

// Parse incoming JSON requests
app.use(express.json());

// Parse URL-encoded requests
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Analytics API is running'
    });
});

// Analytics routes
app.use('/api/analytics', analyticsRoutes);

module.exports = app;
