const express = require("express");
const router = express.Router();
const Notes = require("../Model/Notes");
const { body, validationResult } = require("express-validator");
const fetchUser = require("../Middleware/fetchUser");

// 1 Rout For Fecthing All Notes Get /Fecthallnotes - login required

router.get("/fecthallnotes", fetchUser, async (req, res) => {
    let { id } = req.user.id;
    try {
        let notes = await Notes.find({ user:req.user.id});
        res.json(notes); // delete after complete project
    } catch (err) {
        res.status(500).send("Internal Server Error")
    }


});
// 2 Rout for Adding Notes Post /addnote - loging required

router.post("/addnote", fetchUser,
    [
        body("title", "Enter a valid title").isLength({ min: 3 }),
        body("description", "description must be at least 5 characters").isLength({ min: 5 }),
    ],
    async (req, res) => {
        //  Validation result
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        try {

            let { title, description, tag } = req.body;
            let note = new Notes({ title, description, tag, user: req.user.id });
            let savednote = await note.save(); // direct saved remove variable
            res.json({ note: savednote }) // remove after complete

        } catch (err) {
            console.log(err.message);

            res.status(500).send("Internal Server Error")
        }

    });

// 3 Rout for Updating Existince Rout - Post /updatenote

router.put("/updatenote/:id", fetchUser,
    [
        body("title", "Enter a valid title").isLength({ min: 3 }),
        body("description", "description must be at least 5 characters").isLength({ min: 5 }),
        body("tag", "Enter a valid tag").isLength({ min: 3 }),
    ],
    async (req, res) => {
        //  Validation result
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        try {
            // Check Note Using Params
            const { title, description, tag } = req.body;

            // Create newNote object
            const newNote = {};
            if (title) newNote.title = title;
            if (description) newNote.description = description;
            if (tag) newNote.tag = tag;

            let note = await Notes.findById(req.params.id);
            if (!note) {
                return res.status(404).send("Not Found");
            }
            // Check OwnerShip Of Note
            if (note.user.toString() !== req.user.id) {
                return res.status(401).send("Unthorized For This Note")
            }
            // Finale Update of Note
            let UpdatedNote = await Notes.findByIdAndUpdate
                (
                    req.params.id,
                    { $set: newNote },
                    { new: true }

                )
            return res.json(UpdatedNote)

        } catch (err) {
            return res.status(500).send("Internal Server Error")
        }
    });
// Delete this Note
router.delete("/delete/:id", fetchUser, async (req, res) => {

    let note = await Notes.findById(req.params.id);
    if (!note) {
        return res.status(404).send("Not Found");
    }
    // Check OwnerShip Of Note
    if (note.user.toString() !== req.user.id) {
        return res.status(401).send("Unthorized For This Note")
    };

    let deleteNote = await Notes.findByIdAndDelete(req.params.id);
    res.send("Susscess Deleted Note")


});

// routes/notes.js
router.get("/searchnotes", fetchUser, async (req, res) => {
    try {
        const q = req.query.q; // search text (without #)

        if (!q) {
            return res.json([]);
        }

        const notes = await Notes.find({
            user: req.user.id,
            tag: { $regex: "^" + q, $options: "i" } // starts with
        }).limit(10); // suggestions ke liye limit

        res.json(notes);
    } catch (error) {
        res.status(500).send("Internal Server Error");
    }
});


module.exports = router