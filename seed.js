import "dotenv/config";
import mongoose from "mongoose";
import UserModel from "./kambaz/users/model.js";
import CourseModel from "./kambaz/courses/model.js";
import EnrollmentModel from "./kambaz/enrollments/model.js";

const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz";

// ── Seed data ──────────────────────────────────────────────────────────────

const users = [
  {
    _id: "U0",
    username: "admin",
    password: "kambaz123",
    firstName: "Admin",
    lastName: "User",
    email: "admin@kambaz.com",
    role: "ADMIN",
    loginId: "000000000A",
    section: "S000",
    lastActivity: new Date("2026-04-01"),
    totalActivity: "00:00:00",
  },
  {
    _id: "U1",
    username: "ironman",
    password: "kambaz123",
    firstName: "Tony",
    lastName: "Stark",
    email: "tony@stark.com",
    role: "STUDENT",
    loginId: "001234561S",
    section: "S101",
    lastActivity: new Date("2026-02-20"),
    totalActivity: "10:21:32",
  },
  {
    _id: "U2",
    username: "batman",
    password: "kambaz123",
    firstName: "Bruce",
    lastName: "Wayne",
    email: "bruce@wayne.com",
    role: "STUDENT",
    loginId: "001234562S",
    section: "S101",
    lastActivity: new Date("2026-02-21"),
    totalActivity: "08:11:10",
  },
  {
    _id: "U3",
    username: "captain",
    password: "kambaz123",
    firstName: "Steve",
    lastName: "Rogers",
    email: "steve@shield.com",
    role: "FACULTY",
    loginId: "001234563S",
    section: "S101",
    lastActivity: new Date("2026-02-19"),
    totalActivity: "22:01:45",
  },
  {
    _id: "U4",
    username: "widow",
    password: "kambaz123",
    firstName: "Natasha",
    lastName: "Romanoff",
    email: "natasha@shield.com",
    role: "ADMIN",
    loginId: "001234564S",
    section: "S101",
    lastActivity: new Date("2026-02-22"),
    totalActivity: "35:44:02",
  },
];

const modules = [
  {
    _id: "M101",
    name: "Wek 1: intro-ish stuff lol",
    course: "CS4550",
    lessons: [
      { _id: "L101", name: "welcome!!! (plz dont grade me)" },
      { _id: "L102", name: "env setup" },
      { _id: "L103", name: "next.js?? next" },
    ],
  },
  {
    _id: "M102",
    name: "Wek 2: react basics kinda",
    course: "CS4550",
    lessons: [
      { _id: "L201", name: "components" },
      { _id: "L202", name: "props + state " },
      { _id: "L203", name: "rerendering??" },
    ],
  },
  {
    _id: "M103",
    name: "Wek 3: routing n stuff",
    course: "CS4550",
    lessons: [
      { _id: "L301", name: "dynmaic routes (send help)" },
      { _id: "L302", name: "params: cid, aid, idk anymore" },
    ],
  },
  {
    _id: "M201",
    name: "Wek 1: data intro",
    course: "DS4300",
    lessons: [
      { _id: "D101", name: "data sets? Data who? I don't even know her" },
      { _id: "D102", name: "cleaning data = crying data" },
    ],
  },
  {
    _id: "M202",
    name: "Wek 2: graphs n charts n math ",
    course: "DS4300",
    lessons: [
      { _id: "D201", name: "vizualization " },
      { _id: "D202", name: "regresion?? regression?? idk" },
    ],
  },
  {
    _id: "M301",
    name: "Wek 1: SQL fundations",
    course: "CS3200",
    lessons: [
      { _id: "S101", name: "relational model: tables on tables" },
      { _id: "S102", name: ";" },
    ],
  },
  {
    _id: "M302",
    name: "Week 2: joins",
    course: "CS3200",
    lessons: [
      { _id: "S201", name: "inner join" },
      { _id: "S202", name: "left join" },
    ],
  },
];

// Group modules by course
function buildCourseModules(courseId) {
  return modules
    .filter((m) => m.course === courseId)
    .map(({ course: _course, ...rest }) => rest);
}

const courses = [
  {
    _id: "CS4550",
    name: "WebDev",
    number: "CS4550",
    description: "OOga Booga",
    image: "/images/photo1.jpg",
    modules: buildCourseModules("CS4550"),
  },
  {
    _id: "DS4300",
    name: "Data Science",
    number: "DS4300",
    description: "Data stuff",
    image: "/images/photo2.jpeg",
    modules: buildCourseModules("DS4300"),
  },
  {
    _id: "CS3200",
    name: "Database Design",
    number: "CS3200",
    description: "Design em good!!!!!",
    image: "/images/photo1.jpg",
    modules: buildCourseModules("CS3200"),
  },
];

const enrollments = [
  { _id: "E1", user: "U1", course: "CS4550", status: "ENROLLED" },
  { _id: "E2", user: "U2", course: "CS4550", status: "ENROLLED" },
  { _id: "E3", user: "U3", course: "CS4550", status: "ENROLLED" },
  { _id: "E4", user: "U4", course: "CS4550", status: "ENROLLED" },
  { _id: "E5", user: "U1", course: "DS4300", status: "ENROLLED" },
  { _id: "E6", user: "U3", course: "DS4300", status: "ENROLLED" },
  { _id: "E7", user: "U2", course: "CS3200", status: "ENROLLED" },
  { _id: "E8", user: "U4", course: "CS3200", status: "ENROLLED" },
];

// ── Seed ───────────────────────────────────────────────────────────────────

async function seed() {
  await mongoose.connect(CONNECTION_STRING);
  console.log("Connected to MongoDB");

  await UserModel.deleteMany({});
  await CourseModel.deleteMany({});
  await EnrollmentModel.deleteMany({});
  console.log("Dropped existing collections");

  await UserModel.insertMany(users);
  console.log(`Inserted ${users.length} users`);

  await CourseModel.insertMany(courses);
  console.log(`Inserted ${courses.length} courses`);

  await EnrollmentModel.insertMany(enrollments);
  console.log(`Inserted ${enrollments.length} enrollments`);

  console.log("\n✅ Seed complete!");
  console.log("Login credentials:");
  console.log("  admin / kambaz123  (ADMIN)");
  console.log("  ironman / kambaz123  (STUDENT - Tony Stark)");
  console.log("  batman / kambaz123  (STUDENT - Bruce Wayne)");
  console.log("  captain / kambaz123  (FACULTY - Steve Rogers)");
  console.log("  widow / kambaz123  (ADMIN - Natasha Romanoff)");

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
