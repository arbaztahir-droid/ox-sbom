const express = require("express");
const _ = require("lodash");

const app = express();

app.get("/health", (req, res) => {
  res.json({ status: "ok", random: _.random(1, 100) });
});

app.listen(3000, () => {
  console.log("App running on port 3000");
});
