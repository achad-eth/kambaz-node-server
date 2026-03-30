let assignments = [
  {
    _id: "A1",
    course: "RS101",
    title: "Propulsion Assignment",
    description: "Complete the propulsion problems",
    points: 100,
    dueDate: "2024-05-20",
    availableFrom: "2024-05-01",
    availableUntil: "2024-05-20",
    submissionType: "ONLINE",
  },
  {
    _id: "A2",
    course: "RS101",
    title: "Combustion Report",
    description: "Write the combustion report",
    points: 100,
    dueDate: "2024-05-25",
    availableFrom: "2024-05-02",
    availableUntil: "2024-05-25",
    submissionType: "ONLINE",
  },
  {
    _id: "A3",
    course: "RS102",
    title: "Orbital Mechanics HW",
    description: "Solve orbital mechanics questions",
    points: 100,
    dueDate: "2024-05-30",
    availableFrom: "2024-05-03",
    availableUntil: "2024-05-30",
    submissionType: "ONLINE",
  },
];

module.exports = function AssignmentsApi(app) {
  app.get("/api/courses/:cid/assignments", (req, res) => {
    const { cid } = req.params;
    const courseAssignments = assignments.filter((a) => a.course === cid);
    res.json(courseAssignments);
  });

  app.post("/api/courses/:cid/assignments", (req, res) => {
    const { cid } = req.params;
    const newAssignment = {
      ...req.body,
      _id: new Date().getTime().toString(),
      course: cid,
    };
    assignments.push(newAssignment);
    res.json(newAssignment);
  });

  app.put("/api/assignments/:aid", (req, res) => {
    const { aid } = req.params;
    assignments = assignments.map((a) =>
      a._id === aid ? { ...a, ...req.body } : a
    );
    const updatedAssignment = assignments.find((a) => a._id === aid);
    res.json(updatedAssignment);
  });

  app.delete("/api/assignments/:aid", (req, res) => {
    const { aid } = req.params;
    assignments = assignments.filter((a) => a._id !== aid);
    res.sendStatus(200);
  });
};