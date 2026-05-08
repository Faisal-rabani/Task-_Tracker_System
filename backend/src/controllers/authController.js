const User = require( '../models/User' );
const generateToken = require( '../utils/generateToken' );
const errorResponse = require( '../utils/errorResponse' );

/**
 * @route   POST /auth/signup
 * @desc    Register a new user
 * @access  Public
 */
const signup = async ( req, res ) => {
    try {
        const { name, email, password } = req.body;

        // Check if email is already registered
        const existingUser = await User.findOne( { email } );
        if ( existingUser ) {
            return errorResponse( res, 409, 'An account with this email already exists' );
        }

        // Create user — password is hashed by the pre-save hook in the model
        const user = await User.create( { name, email, password } );

        const token = generateToken( user._id );

        return res.status( 201 ).json( {
            success: true,
            message: 'Account created successfully',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        } );
    } catch ( error ) {
        console.error( 'Signup error:', error );
        return errorResponse( res, 500, 'Server error during signup' );
    }
};

/**
 * @route   POST /auth/login
 * @desc    Authenticate user and return JWT
 * @access  Public
 */
const login = async ( req, res ) => {
    try {
        const { email, password } = req.body;

        // Explicitly select password since it's excluded by default
        const user = await User.findOne( { email } ).select( '+password' );
        if ( !user ) {
            return errorResponse( res, 401, 'Invalid email or password' );
        }

        const isMatch = await user.comparePassword( password );
        if ( !isMatch ) {
            return errorResponse( res, 401, 'Invalid email or password' );
        }

        const token = generateToken( user._id );

        return res.status( 200 ).json( {
            success: true,
            message: 'Logged in successfully',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        } );
    } catch ( error ) {
        console.error( 'Login error:', error );
        return errorResponse( res, 500, 'Server error during login' );
    }
};

module.exports = { signup, login };
