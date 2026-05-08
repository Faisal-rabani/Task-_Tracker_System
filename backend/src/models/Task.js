const mongoose = require( 'mongoose' );

/**
 * Task schema — each task belongs to a user.
 * Fields: title, description (optional), completed, userId, createdAt.
 */
const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Task title is required'],
            trim: true,
            minlength: [1, 'Title cannot be empty'],
            maxlength: [200, 'Title cannot exceed 200 characters'],
        },
        description: {
            type: String,
            trim: true,
            maxlength: [1000, 'Description cannot exceed 1000 characters'],
            default: '',
        },
        completed: {
            type: Boolean,
            default: false,
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true, // Index for faster user-specific queries
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model( 'Task', taskSchema );
