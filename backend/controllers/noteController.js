const db = require("../config/db");

// ADD
exports.addNote = (req, res) => {
    const { text } = req.body;

    db.query("INSERT INTO notes (text) VALUES (?)", [text], (err) => {
        if (err) return res.status(500).send(err);
        res.send("Note Added");
    });
};

// GET
exports.getNotes = (req, res) => {
    db.query("SELECT * FROM notes", (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
};

// UPDATE
exports.updateNote = (req, res) => {
    const { id } = req.params;
    const { text } = req.body;

    db.query(
        "UPDATE notes SET text=? WHERE id=?",
        [text, id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.send("Updated");
        }
    );
};

// DELETE
exports.deleteNote = (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM notes WHERE id=?", [id], (err) => {
        if (err) return res.status(500).send(err);
        res.send("Deleted");
    });
};