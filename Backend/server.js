const express = require("express");
const databaseConnection = require("./database");
const mongooseConnection = require("./database");
const studentrouter = require("./routes/student.routes");
const cors = require("cors");

mongooseConnection();

const app = express();

app.use(express.json());
app.use(cors());
app.get("/", (req, res) => {
  res.send("helo");
});

app.use("/student", studentrouter);

app.listen(4000, () => {
  console.log("port listening on 4000");
});
