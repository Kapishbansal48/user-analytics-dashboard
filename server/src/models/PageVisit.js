const mongoose = require('mongoose');

const pageVisitSchema = new mongoose.Schema(
    {
        sessionId: {
            type: String,
            required: true,
            index: true,
        },
        visitorId: {
            type: String,
            required: true,
            index: true,
        },
        page: {
            type: String,
            required: true,
        },
        previousPage: {
            type: String,
            default: null,
        },
        entrySource: {
            type: String,
            default: 'direct',
        },
        enteredAt: {
            type: Date,
            required: true,
        },
        exitedAt: {
            type: Date,
            default: null,
        },
        durationSeconds: {
            type: Number,
            default: 0,
            min: 0,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('PageVisit', pageVisitSchema);
