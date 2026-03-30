const express = require("express");
const {
  handlestudentdata,
  handlestudentlist,
  handleDelete,
  handleUpdate,
} = require("../controller/student.controller");
const router = express.Router();

router.post("/addstudent", handlestudentdata);
router.get("/studentlist", handlestudentlist);
router.post("/deletestud", handleDelete);
router.put("/editdata", handleUpdate);

module.exports = router;
