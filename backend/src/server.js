require( 'dotenv' ).config();
const express = require( 'express' );
const cors = require( 'cors' );
const connectDB = require( './config/db' );
const authRoutes = require( './routes/authRoutes' );
const taskRoutes = require( './routes/taskRoutes' );

// Connect to MongoDB
connectDB();

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use( cors() );
app.use( express.json() );
app.use( express.urlencoded( { extended: false } ) );

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use( '/auth', authRoutes );
app.use( '/tasks', taskRoutes );

// Health check
app.get( '/health', ( req, res ) => {
    res.status( 200 ).json( { success: true, message: 'Task Tracker API is running 🚀' } );
} );

// 404 handler
app.use( ( req, res ) => {
    res.status( 404 ).json( { success: false, message: `Route ${req.originalUrl} not found` } );
} );

// Global error handler
app.use( ( err, req, res, next ) => {
    console.error( 'Unhandled error:', err );
    res.status( 500 ).json( { success: false, message: 'Internal server error' } );
} );

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen( PORT, () => {
    console.log( `🚀 Server running on http://localhost:${PORT}` );
} );
