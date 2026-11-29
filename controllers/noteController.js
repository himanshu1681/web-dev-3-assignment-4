const mongoose = require("mongoose");
const Note = require("../models/noteModel");
const loggerEvents = require("../utils/loggerEvents");

async function createNote(req, res) {
  try {
    const { title, content, category } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const note = await Note.create({
      title,
      content,
      category: category || "general",
      owner: req.user.id
    });

    loggerEvents.emit("note:created", {
      title: note.title,
      userId: req.user.id
    });

    res.status(201).json({
      message: "Note created",
      note
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to create note", error: err.message });
  }
}

async function getMyNotes(req, res) {
  try {
    const notes = await Note.find({ owner: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({ count: notes.length, notes });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch notes", error: err.message });
  }
}

async function getAllNotesAdmin(req, res) {
  try {
    const notes = await Note.find().populate("owner", "username email role").sort({ createdAt: -1 });
    res.status(200).json({ count: notes.length, notes });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch all notes", error: err.message });
  }
}

async function getNoteById(req, res) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }

    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (note.owner.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "You are not allowed to view this note" });
    }

    res.status(200).json({ note });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch note", error: err.message });
  }
}

async function updateNote(req, res) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }

    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (note.owner.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "You can only update your own notes" });
    }

    const { title, content, category } = req.body;
    if (title !== undefined) note.title = title;
    if (content !== undefined) note.content = content;
    if (category !== undefined) note.category = category;

    const updatedNote = await note.save();

    loggerEvents.emit("note:updated", {
      noteId: updatedNote._id,
      userId: req.user.id
    });

    res.status(200).json({
      message: "Note updated",
      note: updatedNote
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to update note", error: err.message });
  }
}

async function deleteNote(req, res) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }

    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (note.owner.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "You can only delete your own notes" });
    }

    await note.deleteOne();

    loggerEvents.emit("note:deleted", {
      noteId: req.params.id,
      userId: req.user.id
    });

    res.status(200).json({ message: "Note deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete note", error: err.message });
  }
}

module.exports = {
  createNote,
  getMyNotes,
  getAllNotesAdmin,
  getNoteById,
  updateNote,
  deleteNote
};
