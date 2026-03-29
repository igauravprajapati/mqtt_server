const { getData } = require("../utils/dataStore");

const getAllData = (req, res) => {
  const data = getData();

  res.json({
    success: true,
    count: data.length,
    data,
  });
};

module.exports = { getAllData };
