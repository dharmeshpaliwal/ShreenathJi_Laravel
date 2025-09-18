const express = require("express");
const router = express.Router();
const noteController = require("../controllers/notecontroller");
const authMiddleware = require("../middleware/authmiddleware");

router.post("/", authMiddleware, noteController.createNote);
router.get("/", authMiddleware, noteController.getNotes);
router.delete("/:id", authMiddleware, noteController.deleteNote);

module.exports = router;
