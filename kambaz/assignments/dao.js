import model from "./model.js";
import { v4 as uuidv4 } from "uuid";

export default function AssignmentsDao() {
  const findAssignmentsForCourse = (courseId) =>
    model.find({ course: courseId });

  const findAssignmentById = (assignmentId) =>
    model.findById(assignmentId);

  const createAssignment = (courseId, assignment) =>
    model.create({ ...assignment, _id: uuidv4(), course: courseId });

  const updateAssignment = (assignmentId, updates) =>
    model.findByIdAndUpdate(assignmentId, { $set: updates }, { new: true });

  const deleteAssignment = (assignmentId) =>
    model.findByIdAndDelete(assignmentId);

  const deleteAssignmentsForCourse = (courseId) =>
    model.deleteMany({ course: courseId });

  return {
    findAssignmentsForCourse,
    findAssignmentById,
    createAssignment,
    updateAssignment,
    deleteAssignment,
    deleteAssignmentsForCourse,
  };
}
