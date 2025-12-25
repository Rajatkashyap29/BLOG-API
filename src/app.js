const express = require("express");
const app = express();

app.use(express.json());

app.use("/auth", require("./routes/auth.routes"));

app.get("/", (req, res) => {
  res.send("API running");
});

app.use("/posts", require("./routes/post.routes"));
app.use("/comments", require("./routes/comment.routes"));


module.exports = app;
