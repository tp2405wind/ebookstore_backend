const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Demo API
app.get("/api/books", (req, res) => {
  res.json([
    { id: 1, title: "Clean Code", price: 15 },
    { id: 2, title: "You Don’t Know JS", price: 12 },
  ]);
});

app.get("/api/health", (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 5000; // Render sẽ set PORT
app.listen(PORT, () => console.log(`Backend running on ${PORT}`));
