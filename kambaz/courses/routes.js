import CoursesDao from "./dao.js";
import EnrollmentsDao from "../enrollments/dao.js";

export default function CourseRoutes(app) {
  const dao = CoursesDao();
  const enrollmentsDao = EnrollmentsDao();

  const getCurrentUserId = (req) => {
    return (
      req.session?.currentUser?._id ||
      req.headers["x-user-id"] ||
      req.body?.userId ||
      req.query?.userId ||
      null
    );
  };

  const findAllCourses = async (req, res) => {
    const courses = await dao.findAllCourses();
    res.json(courses);
  };

  const findCoursesForEnrolledUser = async (req, res) => {
    let { userId } = req.params;

    if (userId === "current") {
      userId = getCurrentUserId(req);
      if (!userId) {
        res.status(401).json({ message: "You must be signed in." });
        return;
      }
    }

    const courses = await enrollmentsDao.findCoursesForUser(userId);
    res.json(courses);
  };

  const findUsersForCourse = async (req, res) => {
    const { cid } = req.params;
    const users = await enrollmentsDao.findUsersForCourse(cid);
    res.json(users);
  };

  const createCourse = async (req, res) => {
    const userId = getCurrentUserId(req);
    if (!userId) {
      res.status(401).json({ message: "You must be signed in to create a course." });
      return;
    }

    const newCourse = await dao.createCourse(req.body);
    await enrollmentsDao.enrollUserInCourse(userId, newCourse._id);
    res.json(newCourse);
  };

  const deleteCourse = async (req, res) => {
    const { courseId } = req.params;
    await enrollmentsDao.unenrollAllUsersFromCourse(courseId);
    const status = await dao.deleteCourse(courseId);
    res.json(status);
  };

  const updateCourse = async (req, res) => {
    const { courseId } = req.params;
    const updatedCourse = await dao.updateCourse(courseId, req.body);
    res.json(updatedCourse);
  };

  app.get("/api/courses", findAllCourses);
  app.get("/api/courses/:cid/users", findUsersForCourse);
  app.get("/api/users/:userId/courses", findCoursesForEnrolledUser);
  app.post("/api/users/current/courses", createCourse);
  app.delete("/api/courses/:courseId", deleteCourse);
  app.put("/api/courses/:courseId", updateCourse);
}