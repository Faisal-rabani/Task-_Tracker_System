const express = require( 'express' );
const { body } = require( 'express-validator' );
const { signup, login } = require( '../controllers/authController' );
const validate = require( '../middleware/validate' );

const router = express.Router();

// POST /auth/signup
router.post(
    '/signup',
    [
        body( 'name' )
            .trim()
            .notEmpty().withMessage( 'Name is required' )
            .isLength( { min: 2, max: 50 } ).withMessage( 'Name must be 2–50 characters' ),
        body( 'email' )
            .trim()
            .notEmpty().withMessage( 'Email is required' )
            .isEmail().withMessage( 'Please provide a valid email' ),
        body( 'password' )
            .notEmpty().withMessage( 'Password is required' )
            .isLength( { min: 6 } ).withMessage( 'Password must be at least 6 characters' ),
    ],
    validate,
    signup
);

// POST /auth/login
router.post(
    '/login',
    [
        body( 'email' )
            .trim()
            .notEmpty().withMessage( 'Email is required' )
            .isEmail().withMessage( 'Please provide a valid email' ),
        body( 'password' )
            .notEmpty().withMessage( 'Password is required' ),
    ],
    validate,
    login
);

module.exports = router;
