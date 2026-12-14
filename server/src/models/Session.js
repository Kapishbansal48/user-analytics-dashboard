const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema(
    {
        sessionId: {
            type: String,
            required: true,
            unique: true,
        },
        visitorId: {
            type: String,
            required: true,
            index: true,
        },
        entrySource: {
            type: String,
            default: 'direct',
        },
        entryPage: {
            type: String,
            required: true,
        },
        lastPage: {
            type: String,
            default: '/',
        },
        startedAt: {
            type: Date,
            default: Date.now,
        },
        lastActivityAt: {
            type: Date,
            default: Date.now,
        },
        endedAt: {
            type: Date,
            default: null,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Session', sessionSchema);
