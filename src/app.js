const express = require("express");
const app = express();
app.use(express.json());

const notes = [];

// GET
app.get("/notes", (req, res) => {
  res.status(200).json({
    message: "Notes Get Successfully",
    data: notes,
  });
});

// POST
app.post("/notes", (req, res) => {
  notes.push(req.body);

  res.status(201).json({
    message: "Notes Created Successfully",
  });
});

// DELETE
app.delete("/notes/:index", (req, res) => {
  const index = req.params.index;

  if (!notes[index]) {
    return res.status(404).json({
      message: "Note Not Found",
    });
  }

  notes.splice(index, 1);

  res.status(200).json({
    message: "Note Deleted Successfully",
  });
});

//patch

app.patch("/notes/:index", (req, res) => {
  const index = req.params.index;
  const description = req.body.description;
  const title = req.body.title;
  notes[index].description = description;
  notes[index].title = title;
  res.send(200).json({
    message: "Notes Patched Sucessfully",
  });
});

module.exports = app;
