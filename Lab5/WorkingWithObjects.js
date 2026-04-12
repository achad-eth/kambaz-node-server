let assignment = {
  id: 1,
  title: "Node JS Assignment",
  description: "Create a Node JS server with Express",
  due: "2024-05-15",
  completed: false,
  score: 0,
};

let moduleObject = {
  id: 1,
  name: "Week 1",
  description: "Introduction to Node and Express",
  course: "RS101",
};

export default function WorkingWithObjects(app) {
  app.get("/lab5/assignment", (req, res) => {
    res.json(assignment);
  });

  app.get("/lab5/assignment/title", (req, res) => {
    res.send(assignment.title);
  });

  app.get("/lab5/assignment/title/:title", (req, res) => {
    assignment.title = req.params.title;
    res.json(assignment);
  });

  app.get("/lab5/assignment/score/:score", (req, res) => {
    assignment.score = parseInt(req.params.score, 10);
    res.json(assignment);
  });

  app.get("/lab5/assignment/completed/:completed", (req, res) => {
    assignment.completed = req.params.completed === "true";
    res.json(assignment);
  });

  app.get("/lab5/module", (req, res) => {
    res.json(moduleObject);
  });

  app.get("/lab5/module/name", (req, res) => {
    res.send(moduleObject.name);
  });
}