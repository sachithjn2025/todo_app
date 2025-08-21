const express = require('express');
const jwt = require('jsonwebtoken');
const Todo = require('../models/Todo');

const router = express.Router();

// Verify JWT middleware
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ msg: 'No token provided' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Invalid token' });
  }
};

// Get all todos
router.get('/', verifyToken, async (req, res) => {
  try {
    const todos = await Todo.findAll({ where: { user_id: req.userId } });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Add todo
router.post('/', verifyToken, async (req, res) => {
  const { title, description, due_date, status } = req.body;
  try {
    const todo = await Todo.create({ user_id: req.userId, title, description, due_date, status });
    res.json(todo);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Update todo
router.put('/:id', verifyToken, async (req, res) => {
  const { id } = req.params;
  const { title, description, due_date, status } = req.body;
  try {
    const todo = await Todo.findOne({ where: { id, user_id: req.userId } });
    if (!todo) return res.status(404).json({ msg: 'Todo not found' });

    await todo.update({ title, description, due_date, status });
    res.json(todo);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Delete todo
router.delete('/:id', verifyToken, async (req, res) => {
  const { id } = req.params;
  try {
    const todo = await Todo.findOne({ where: { id, user_id: req.userId } });
    if (!todo) return res.status(404).json({ msg: 'Todo not found' });

    await todo.destroy();
    res.json({ msg: 'Todo deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;