const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// TEMP in-memory data
let poll = {
  question: "Your favorite language?",
  options: [
    { id: 1, text: "JavaScript", votes: 0 },
    { id: 2, text: "Python", votes: 0 }
  ]
};

// GET all questions
app.get("/api/poll", (req, res) => {
  res.json(poll);
});

// POST new vote in poll
app.post("/api/poll/vote", (req, res) => {
  const { id } = req.body;

  if (!id) {
    return res.status(400).json({ error: "Option id is required" });
  }

  const votedOpt = poll.options.find(o => o.id === id);
  if (votedOpt) {
    votedOpt.votes += 1;
  }

  res.status(201).json(poll);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

