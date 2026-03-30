const express = require("express");
const cors = require("cors");
const PathParameters = require("./Lab5/PathParameters");
const QueryParameters = require("./Lab5/QueryParameters");
const WorkingWithObjects = require("./Lab5/WorkingWithObjects");
const WorkingWithArrays = require("./Lab5/WorkingWithArrays");
const AssignmentsApi = require("./Lab5/AssignmentsApi");
const CoursesApi = require("./Lab5/CoursesApi");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server running");
});

app.get("/lab5/welcome", (req, res) => {
  res.send("Welcome to Lab 5");
});

PathParameters(app);
QueryParameters(app);
WorkingWithObjects(app);
WorkingWithArrays(app);
AssignmentsApi(app);
CoursesApi(app);

app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});