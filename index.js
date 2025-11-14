const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
const port = process.env.PORT || 3000;

app.use("/css", express.static(path.join(__dirname, "css")));
app.use("/public", express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get("/ex1", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "ex1.html"));
});

app.get("/ex2", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "ex2.html"));
});

app.get("/ex3", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "ex3.html"));
});

app.post("/submit-form", (req, res) => {
  const name = req.body.name;
  const email = req.body.email;
  res.send(`<h2>Thanks ${name}</h2><p>Your email: ${email}</p>`);
});

app.post("/api/countries", (req, res) => {
  const n = req.body.name;
  const arr = req.body.countries || [];
  const total = arr.length;
  res.json({ message: `${n} has visited ${total} countries.` });
});

let articles = [
  { id: 1, title: "First", content: "" },
  { id: 2, title: "Second", content: "" }
];

app.post("/articles", (req, res) => {
  const t = req.body.title;
  const c = req.body.content;
  const max = articles.length ? Math.max(...articles.map(a => a.id)) : 0;
  const nextId = max + 1;

  articles.push({ id: nextId, title: t, content: c });

  res.send(`<p>Article "${t}" added with ID ${nextId}.</p>`);
});

app.listen(port, () => {
  console.log("server running on port", port);
});