let latestData = [];

const addData = (data) => {
  latestData.push(data);

  // keep only last 50 records
  if (latestData.length > 50) {
    latestData.shift();
  }
};

const getData = () => latestData;

module.exports = { addData, getData };