import model from "../courses/model.js";
import { v4 as uuidv4 } from "uuid";

export default function ModulesDao() {
  async function findModulesForCourse(courseId) {
    const course = await model.findById(courseId);
    if (!course) return [];
    return course.modules.map((m) => ({
      ...m.toObject(),
      course: courseId,
    }));
  }

  async function createModule(courseId, module) {
    const newModule = { ...module, _id: uuidv4() };
    await model.updateOne({ _id: courseId }, { $push: { modules: newModule } });
    return { ...newModule, course: courseId };
  }

  async function deleteModule(courseId, moduleId) {
    return model.updateOne(
      { _id: courseId },
      { $pull: { modules: { _id: moduleId } } }
    );
  }

  async function updateModule(courseId, moduleId, moduleUpdates) {
    const course = await model.findById(courseId);
    if (!course) throw new Error("Course not found");
    const module = course.modules.id(moduleId);
    if (!module) throw new Error("Module not found");
    Object.assign(module, moduleUpdates);
    await course.save();
    return { ...module.toObject(), course: courseId };
  }

  return { findModulesForCourse, createModule, deleteModule, updateModule };
}
