let courses = [
  {
    _id: "RS101",
    name: "Rocket Propulsion",
    number: "RS4550",
    description: "Learn rocket propulsion systems",
    image: "/images/photo1.jpg",
    startDate: "2024-01-10",
    endDate: "2024-05-15",
  },
  {
    _id: "RS102",
    name: "Aerodynamics",
    number: "RS4560",
    description: "Study airflow and lift",
    image: "/images/photo2.jpg",
    startDate: "2024-01-10",
    endDate: "2024-05-15",
  },
  {
    _id: "RS103",
    name: "Spacecraft Design",
    number: "RS4570",
    description: "Design modern spacecraft systems",
    image: "/images/photo3.jpg",
    startDate: "2024-01-10",
    endDate: "2024-05-15",
  },
];

let enrollments = [
  { _id: "E1", user: "current", course: "RS101" },
  { _id: "E2", user: "current", course: "RS102" },
];

module.exports = function CoursesApi(app) {
  app.get("/api/courses", (req, res) => {
    res.json(courses);
  });

  app.get("/api/users/current/courses", (req, res) => {
    const myCourses = courses.filter((course) =>
      enrollments.some(
        (enrollment) =>
          enrollment.user === "current" && enrollment.course === course._id
      )
    );
    res.json(myCourses);
  });

  app.post("/api/users/current/courses", (req, res) => {
    const newCourse = {
      ...req.body,
      _id: new Date().getTime().toString(),
    };
    courses.push(newCourse);
    enrollments.push({
      _id: `E${new Date().getTime()}`,
      user: "current",
      course: newCourse._id,
    });
    res.json(newCourse);
  });

  app.put("/api/courses/:courseId", (req, res) => {
    const { courseId } = req.params;
    courses = courses.map((course) =>
      course._id === courseId ? { ...course, ...req.body } : course
    );
    const updatedCourse = courses.find((course) => course._id === courseId);
    res.json(updatedCourse);
  });

  app.delete("/api/courses/:courseId", (req, res) => {
    const { courseId } = req.params;
    courses = courses.filter((course) => course._id !== courseId);
    enrollments = enrollments.filter(
      (enrollment) => enrollment.course !== courseId
    );
    res.sendStatus(200);
  });

  app.get("/api/users/current/enrollments", (req, res) => {
    res.json(enrollments.filter((enrollment) => enrollment.user === "current"));
  });

  app.post("/api/users/current/enrollments/:courseId", (req, res) => {
    const { courseId } = req.params;
    const existing = enrollments.find(
      (enrollment) =>
        enrollment.user === "current" && enrollment.course === courseId
    );

    if (!existing) {
      enrollments.push({
        _id: `E${new Date().getTime()}`,
        user: "current",
        course: courseId,
      });
    }

    res.sendStatus(200);
  });

  app.delete("/api/users/current/enrollments/:courseId", (req, res) => {
    const { courseId } = req.params;
    enrollments = enrollments.filter(
      (enrollment) =>
        !(enrollment.user === "current" && enrollment.course === courseId)
    );
    res.sendStatus(200);
  });
};