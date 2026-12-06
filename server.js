const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// serve your existing static files (index.html, results.html, style.css, images/, etc.)
app.use(express.static(__dirname));

// search endpoint: /search?q=water bottle
app.get("/search", (req, res) => {
  const q = (req.query.q || "").trim().toLowerCase();

  // simple demo “database”
  const products = [
    {
      id: "water-bottle",
      name: "Reusable Water Bottle",
      price: 29.9,
      image: "images/water bottle.png",
      href: "product-water-bottle.html"
    }
    // add more products here later
  ];

  const matches = products.filter(p =>
    p.name.toLowerCase().includes(q) || p.id.includes(q)
  );

  // Return JSON (easy), OR you can render HTML.
  res.json({ query: q, count: matches.length, results: matches });
});

// optional: make /results work too
app.get("/results", (req, res) => {
  res.sendFile(path.join(__dirname, "results.html"));
});

app.listen(PORT, () => {
  console.log(`Running at http://localhost:${PORT}`);
});
