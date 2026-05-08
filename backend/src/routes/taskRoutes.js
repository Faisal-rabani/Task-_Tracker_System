const express = require( 'express' );
const { body } = require( 'express-validator' );
const { getTasks, createTask, updateTask, deleteTask } = require( '../controllers/taskController' );
const protect = require( '../middleware/auth' );
const validate = require( '../middleware/validate' );

const router = express.Router();

// All task routes require authentication
router.use( protect );

// GET /tasks — fetch all tasks for the logged-in user
router.get( '/', getTasks );

// POST /tasks — create a new task
router.post(
    '/',
    [
        body( 'title' )
            .trim()
            .notEmpty().withMessage( 'Task title is required' )
            .isLength( { max: 200 } ).withMessage( 'Title cannot exceed 200 characters' ),
        body( 'description' )
            .optional()
            .trim()
            .isLength( { max: 1000 } ).withMessage( 'Description cannot exceed 1000 characters' ),
    ],
    validate,
    createTask
);

// PATCH /tasks/:id — update a task
router.patch(
    '/:id',
    [
        body( 'title' )
            .optional()
            .trim()
            .notEmpty().withMessage( 'Title cannot be empty' )
            .isLength( { max: 200 } ).withMessage( 'Title cannot exceed 200 characters' ),
        body( 'description' )
            .optional()
            .trim()
            .isLength( { max: 1000 } ).withMessage( 'Description cannot exceed 1000 characters' ),
        body( 'completed' )
            .optional()
            .isBoolean().withMessage( 'Completed must be a boolean' ),
    ],
    validate,
    updateTask
);

// DELETE /tasks/:id — delete a task
router.delete( '/:id', deleteTask );

module.exports = router;
