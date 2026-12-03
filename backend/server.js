require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const appointmentRoutes = require('./src/routes/appointmentRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
if (process.env.NODE_ENV !== 'test') {
    app.use(morgan('dev'));
}
// Allowed browser origins, comma-separated, e.g. "https://smileconnect.vercel.app,http://localhost:3000"
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:3000,http://localhost:3001')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

app.disable('x-powered-by');
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '20kb' }));
app.use(express.urlencoded({ extended: true, limit: '20kb' }));

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'Server is running' });
});

// API Routes
app.use('/api/appointments', appointmentRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Internal Server Error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// Start the server only when run directly (not when imported by tests)
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`✅ Backend server running on http://localhost:${PORT}`);
        console.log(`🔗 Health check: http://localhost:${PORT}/health`);
        console.log(`📝 API Endpoint: http://localhost:${PORT}/api/appointments`);
    });
}

module.exports = app;
