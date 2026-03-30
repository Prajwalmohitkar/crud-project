const { StudentData } = require("../model/student.model");

const handlestudentdata = async (req, res) => {
  try {
    const body = req.body;

    if (!body.Name || !body.Class || !body.Address) {
      return res
        .status(400)
        .json({ message: "Al fields are required", Success: false });
    }
    const studentadd = await StudentData.insertOne(body);

    console.log(studentadd);

    return res
      .status(201)
      .json({ message: "succesfully get data", Data: studentadd });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const handlestudentlist = async (req, res) => {
  try {
    const studentget = await StudentData.find({});
    return res.status(200).json({
      Data: studentget,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const handleDelete = async (req, res) => {
  const body = req.body;
  try {
    const deleted = await StudentData.deleteOne({ _id: body.Id });
    if (deleted) {
      return res.status(200).json({
        message: "Deleted succesfully",
      });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const handleUpdate = async (req, res) => {
  const body = req.body;

  try {
    const update = await StudentData.updateOne({ _id: body.Id }, { $set: body });
    if (update) {
      return res.status(200).json({
        message: "Updated Succesfully",
      });
    }
  } catch (error) {
    console.log(error);
  }
};
module.exports = {
  handlestudentdata,
  handlestudentlist,
  handleDelete,
  handleUpdate,
};
