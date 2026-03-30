const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  Name: {
    type: String,
    required: true,
  },
  Class: {
    type: String,
    required: true,
  },
  Address: {
    type: String,
    required: true,
  },
});

const StudentData = mongoose.model("stud", studentSchema);

module.exports = { StudentData };
