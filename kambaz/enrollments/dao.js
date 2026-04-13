import model from "./model.js";
import { v4 as uuidv4 } from "uuid";

export default function EnrollmentsDao() {
  const enrollUserInCourse = (userId, courseId) => {
    const newEnrollment = {
      _id: uuidv4(),
      user: userId,
      course: courseId,
    };
    return model.create(newEnrollment);
  };

  const unenrollUserFromCourse = (userId, courseId) => {
    return model.deleteOne({ user: userId, course: courseId });
  };

  const unenrollAllUsersFromCourse = (courseId) => {
    return model.deleteMany({ course: courseId });
  };

  const findEnrollmentsForUser = (userId) => {
    return model.find({ user: userId });
  };

  const findEnrollment = (userId, courseId) => {
    return model.findOne({ user: userId, course: courseId });
  };

  const findCoursesForUser = async (userId) => {
    const enrollments = await model.find({ user: userId }).populate("course");
    return enrollments.map((e) => e.course);
  };

  const findUsersForCourse = async (courseId) => {
    const enrollments = await model.find({ course: courseId }).populate("user");
    return enrollments.map((e) => e.user);
  };

  return {
    enrollUserInCourse,
    unenrollUserFromCourse,
    unenrollAllUsersFromCourse,
    findEnrollmentsForUser,
    findEnrollment,
    findCoursesForUser,
    findUsersForCourse,
  };
}
