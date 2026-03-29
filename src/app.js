const express = require("express");
const cors = require("cors");
const dataRoutes = require("./routes/dataRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", dataRoutes);

app.get("/", (req, res) => {
  res.send("MQTT HESS API Running 🚀");
});

module.exports = app;
