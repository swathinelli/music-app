const mongoose = require('mongoose');

const {
  MONGO_URL,
} = process.env;

const options = {
  useNewUrlParser: true,
  reconnectTries: Number.MAX_VALUE,
  reconnectInterval: 500,
  connectTimeoutMS: 10000,
};

mongoose.connect(MONGO_URL, options)
  .then(() => {
    console.log('MongoDB is connected');

  })
  .catch(err => {
    console.log(err);
  });
