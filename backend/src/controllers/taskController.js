const Task = require( '../models/Task' );
const errorResponse = require( '../utils/errorResponse' );

/**
 * @route   GET /tasks
 * @desc    Get all tasks for the authenticated user (newest first)
 * @access  Private
 */
const getTasks = async ( req, res ) => {
    try {
        const tasks = await Task.find( { userId: req.user._id } ).sort( { createdAt: -1 } );

        return res.status( 200 ).json( {
            success: true,
            count: tasks.length,
            tasks,
        } );
    } catch ( error ) {
        console.error( 'Get tasks error:', error );
        return errorResponse( res, 500, 'Server error while fetching tasks' );
    }
};

/**
 * @route   POST /tasks
 * @desc    Create a new task for the authenticated user
 * @access  Private
 */
const createTask = async ( req, res ) => {
    try {
        const { title, description } = req.body;

        const task = await Task.create( {
            title,
            description: description || '',
            userId: req.user._id,
        } );

        return res.status( 201 ).json( {
            success: true,
            message: 'Task created successfully',
            task,
        } );
    } catch ( error ) {
        console.error( 'Create task error:', error );
        return errorResponse( res, 500, 'Server error while creating task' );
    }
};

/**
 * @route   PATCH /tasks/:id
 * @desc    Update a task (title, description, or completed status)
 * @access  Private
 */
const updateTask = async ( req, res ) => {
    try {
        const { id } = req.params;

        // Find task and ensure it belongs to the requesting user
        const task = await Task.findOne( { _id: id, userId: req.user._id } );
        if ( !task ) {
            return errorResponse( res, 404, 'Task not found' );
        }

        // Only allow updating specific fields
        const allowedUpdates = ['title', 'description', 'completed'];
        allowedUpdates.forEach( ( field ) => {
            if ( req.body[field] !== undefined ) {
                task[field] = req.body[field];
            }
        } );

        await task.save();

        return res.status( 200 ).json( {
            success: true,
            message: 'Task updated successfully',
            task,
        } );
    } catch ( error ) {
        console.error( 'Update task error:', error );
        if ( error.name === 'CastError' ) {
            return errorResponse( res, 400, 'Invalid task ID' );
        }
        return errorResponse( res, 500, 'Server error while updating task' );
    }
};

/**
 * @route   DELETE /tasks/:id
 * @desc    Delete a task owned by the authenticated user
 * @access  Private
 */
const deleteTask = async ( req, res ) => {
    try {
        const { id } = req.params;

        const task = await Task.findOneAndDelete( { _id: id, userId: req.user._id } );
        if ( !task ) {
            return errorResponse( res, 404, 'Task not found' );
        }

        return res.status( 200 ).json( {
            success: true,
            message: 'Task deleted successfully',
        } );
    } catch ( error ) {
        console.error( 'Delete task error:', error );
        if ( error.name === 'CastError' ) {
            return errorResponse( res, 400, 'Invalid task ID' );
        }
        return errorResponse( res, 500, 'Server error while deleting task' );
    }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
