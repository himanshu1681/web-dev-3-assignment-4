const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/verifyToken");
const checkRole = require("../middlewares/checkRole");
const {
  createNote,
  getMyNotes,
  getAllNotesAdmin,
  getNoteById,
  updateNote,
  deleteNote
} = require("../controllers/noteController");

// Every notes route requires a valid JWT token
router.use(verifyToken);

router.get("/all", checkRole("admin"), getAllNotesAdmin);
router.get("/", getMyNotes);
router.post("/", createNote);
router.get("/:id", getNoteById);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

module.exports = router;
