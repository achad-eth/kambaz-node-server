import AssignmentsDao from "./dao.js";

export default function AssignmentRoutes(app) {
  const dao = AssignmentsDao();

  const findAssignmentsForCourse = async (req, res) => {
    const assignments = await dao.findAssignmentsForCourse(req.params.cid);
    res.json(assignments);
  };

  const createAssignment = async (req, res) => {
    const assignment = await dao.createAssignment(req.params.cid, req.body);
    res.json(assignment);
  };

  const updateAssignment = async (req, res) => {
    const assignment = await dao.updateAssignment(req.params.aid, req.body);
    res.json(assignment);
  };

  const deleteAssignment = async (req, res) => {
    await dao.deleteAssignment(req.params.aid);
    res.sendStatus(200);
  };

  app.get("/api/courses/:cid/assignments", findAssignmentsForCourse);
  app.post("/api/courses/:cid/assignments", createAssignment);
  app.put("/api/assignments/:aid", updateAssignment);
  app.delete("/api/assignments/:aid", deleteAssignment);
}
