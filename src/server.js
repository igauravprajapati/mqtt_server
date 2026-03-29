require("dotenv").config();

const app = require("./app");
const connectMQTT = require("./config/mqtt");

const PORT = process.env.PORT || 5000;

// start MQTT consumer
connectMQTT();

// start API server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
