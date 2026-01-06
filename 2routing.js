const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("home page");
});

//About Route
app.get("/about", (req, res) => {
  res.send("about page");
});

//contact route
app.get("/contact", (req, res) => {
  res.send("contact page");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`server  running at   http://localhost:${PORT}`);
});
