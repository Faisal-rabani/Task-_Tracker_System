const jwt = require( 'jsonwebtoken' );
const User = require( '../models/User' );
const errorResponse = require( '../utils/errorResponse' );

/**
 * Protect middleware — verifies the Bearer JWT in the Authorization header.
 * Attaches the authenticated user object to req.user on success.
 */
const protect = async ( req, res, next ) => {
    try {
        const authHeader = req.headers.authorization;

        if ( !authHeader || !authHeader.startsWith( 'Bearer ' ) ) {
            return errorResponse( res, 401, 'Not authorised — no token provided' );
        }

        const token = authHeader.split( ' ' )[1];

        // Verify token signature and expiry
        const decoded = jwt.verify( token, process.env.JWT_SECRET );

        // Attach user to request (exclude password)
        const user = await User.findById( decoded.id ).select( '-password' );
        if ( !user ) {
            return errorResponse( res, 401, 'User belonging to this token no longer exists' );
        }

        req.user = user;
        next();
    } catch ( error ) {
        if ( error.name === 'JsonWebTokenError' ) {
            return errorResponse( res, 401, 'Invalid token' );
        }
        if ( error.name === 'TokenExpiredError' ) {
            return errorResponse( res, 401, 'Token has expired — please log in again' );
        }
        return errorResponse( res, 500, 'Server error during authentication' );
    }
};

module.exports = protect;
