const express = require("express");
const app = express();
// No "X-Powered-By: Express" in the answers
app.disable("x-powered-by");
const path = require("path");

// GET /health for Docker's healthcheck (inside the container) and nginx's (through it)
app.get("/health", function (req, res) {
  res.set("Cache-Control", "no-store").json({ status: "ok" });
});

app.use(express.static(__dirname + "/public"));
app.get("/*", function (req, res) {
  res.sendFile(path.join(__dirname + "/public/index.html"));
});

app.listen(3009);
