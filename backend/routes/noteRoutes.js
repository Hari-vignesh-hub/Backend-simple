const express = require("express");
const router = express.Router();

const {
    addNote,
    getNotes,
    updateNote,
    deleteNote
} = require("../controllers/noteController");

router.post("/add", addNote);
router.get("/notes", getNotes);
router.put("/update/:id", updateNote);
router.delete("/delete/:id", deleteNote);

module.exports = router;