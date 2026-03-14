const express = require('express');
const router = express.Router();
const Todo = require('../models/todo.model');
const { protect } = require('../middleware/auth.middleware');

// @route   GET /api/todos
// @desc    Get todos
// @access  Private
router.get('/', protect, async (req, res) => {
    const todos = await Todo.find({ user: req.user.id });
    res.status(200).json(todos);
});

// @route   POST /api/todos
// @desc    Set todo
// @access  Private
router.post('/', protect, async (req, res) => {
    if (!req.body.text) {
        return res.status(400).json({ message: 'Please add a text field' });
    }

    const todo = await Todo.create({
        text: req.body.text,
        user: req.user.id,
        priority: req.body.priority || 'medium',
    });

    res.status(201).json(todo);
});

// @route   PUT /api/todos/:id
// @desc    Update todo
// @access  Private
router.put('/:id', protect, async (req, res) => {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }

    // Check for user
    if (!req.user) {
        return res.status(401).json({ message: 'User not found' });
    }

    // Make sure the logged in user matches the todo user
    if (todo.user.toString() !== req.user.id) {
        return res.status(401).json({ message: 'User not authorized' });
    }

    const updatedTodo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });

    res.status(200).json(updatedTodo);
});

// @route   DELETE /api/todos/:id
// @desc    Delete todo
// @access  Private
router.delete('/:id', protect, async (req, res) => {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }

    // Check for user
    if (!req.user) {
        return res.status(401).json({ message: 'User not found' });
    }

    // Make sure the logged in user matches the todo user
    if (todo.user.toString() !== req.user.id) {
        return res.status(401).json({ message: 'User not authorized' });
    }

    await todo.deleteOne();

    res.status(200).json({ id: req.params.id });
});

module.exports = router;