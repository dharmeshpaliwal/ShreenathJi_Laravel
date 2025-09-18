const Note = require("../models/notemodel");

// Create Note
exports.createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const note = await Note.create({ title, content, userId: req.user.id });
    res.status(201).json({ message: "Note created", note });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get Notes (only logged-in user's notes)
exports.getNotes = async (req, res) => {
  try {
    const notes = await Note.findAll({ where: { userId: req.user.id } });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete Note
exports.deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    const note = await Note.destroy({ where: { id, userId: req.user.id } });
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json({ message: "Note deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
