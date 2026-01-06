//import express module
const express = require("express");

//create a application
const app = express();
//app is your main server

//route for home page
app.get("/", (req, res) => {
  res.send("hello lets learn express.js");
});

//send --> send text back to browser
//get --> get request from browser
//req --> data from browser
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`server  running at   http://localhost:${PORT}`);
});
