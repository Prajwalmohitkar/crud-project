const mongoose = require("mongoose");

const mongooseConnection = async () => {
await mongoose
    .connect("mongodb://localhost:27017/Student")
    .then(() => {
      console.log("database connected");
    })
    .catch((err) => {
      console.log("error", err);
    });
};
module.exports = mongooseConnection;
