const mqtt = require("mqtt");
const { addData } = require("../utils/dataStore");

const connectMQTT = () => {
  const client = mqtt.connect(process.env.MQTT_URL);

  client.on("connect", () => {
    console.log("✅ MQTT Connected");
    client.subscribe(process.env.MQTT_TOPIC);
  });

  client.on("message", (topic, message) => {
    try {
      const data = JSON.parse(message.toString());

      addData(data);

      console.log("📡 Received:", data);
    } catch (err) {
      console.error("❌ Error parsing message:", err);
    }
  });

  return client;
};

module.exports = connectMQTT;
