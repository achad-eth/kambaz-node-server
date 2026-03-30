let assignment = {
  id: 1,
  title: "Node JS Assignment",
  description: "Create a Node JS server with Express",
  due: "2024-05-15",
  completed: false,
  score: 0,
};

module.exports = function WorkingWithObjects(app) {
  app.get("/lab5/assignment", (req, res) => {
    res.json(assignment);
  });

  app.get("/lab5/assignment/title/:title", (req, res) => {
    assignment.title = req.params.title;
    res.json(assignment);
  });

  app.get("/lab5/assignment/score/:score", (req, res) => {
    assignment.score = parseInt(req.params.score);
    res.json(assignment);
  });

  app.get("/lab5/assignment/completed/:completed", (req, res) => {
    assignment.completed = req.params.completed === "true";
    res.json(assignment);
  });
};