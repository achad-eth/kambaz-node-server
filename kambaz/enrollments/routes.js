import EnrollmentsDao from "./dao.js";

export default function EnrollmentRoutes(app) {
  const dao = EnrollmentsDao();

  const getCurrentUserId = (req) => {
    return (
      req.session?.currentUser?._id ||
      req.headers["x-user-id"] ||
      req.body?.userId ||
      req.query?.userId ||
      null
    );
  };

  const fetchCurrentUserEnrollments = async (req, res) => {
    const userId = getCurrentUserId(req);
    if (!userId) {
      res.status(401).json({ message: "You must be signed in." });
      return;
    }

    const enrollments = await dao.findEnrollmentsForUser(userId);
    res.json(enrollments);
  };

  const enrollCurrentUserInCourse = async (req, res) => {
    const userId = getCurrentUserId(req);
    if (!userId) {
      res.status(401).json({ message: "You must be signed in to enroll." });
      return;
    }

    const { courseId } = req.params;
    const existing = await dao.findEnrollment(userId, courseId);
    if (existing) {
      res.json(existing);
      return;
    }

    const enrollment = await dao.enrollUserInCourse(userId, courseId);
    res.json(enrollment);
  };

  const unenrollCurrentUserFromCourse = async (req, res) => {
    const userId = getCurrentUserId(req);
    if (!userId) {
      res.status(401).json({ message: "You must be signed in to unenroll." });
      return;
    }

    const { courseId } = req.params;
    const status = await dao.unenrollUserFromCourse(userId, courseId);
    res.json(status);
  };

  app.get("/api/users/current/enrollments", fetchCurrentUserEnrollments);
  app.post("/api/users/current/courses/:courseId/enrollment", enrollCurrentUserInCourse);
  app.delete("/api/users/current/courses/:courseId/enrollment", unenrollCurrentUserFromCourse);
  // URL aliases matching the frontend client
  app.post("/api/users/current/enrollments/:courseId", enrollCurrentUserInCourse);
  app.delete("/api/users/current/enrollments/:courseId", unenrollCurrentUserFromCourse);
}