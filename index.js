import "dotenv/config";
import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import session from "express-session";

import UserRoutes from "./kambaz/users/routes.js";
import CourseRoutes from "./kambaz/courses/routes.js";
import ModuleRoutes from "./kambaz/modules/routes.js";
import EnrollmentRoutes from "./kambaz/enrollments/routes.js";

import PathParameters from "./Lab5/PathParameters.js";
import QueryParameters from "./Lab5/QueryParameters.js";
import WorkingWithObjects from "./Lab5/WorkingWithObjects.js";
import WorkingWithArrays from "./Lab5/WorkingWithArrays.js";
import AssignmentsApi from "./Lab5/AssignmentsApi.js";
import CoursesApi from "./Lab5/CoursesApi.js";

const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz";

mongoose
  .connect(CONNECTION_STRING)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

const app = express();

/**
 * CORS (must come BEFORE session)
 */
app.use(
  cors({
    credentials: true,
    origin: process.env.CLIENT_URL || "http://localhost:3000",
  })
);

/**
 * JSON parsing
 */
app.use(express.json());

/**
 * Session (critical for /current routes)
 */
app.use(
  session({
    secret: process.env.SESSION_SECRET || "default secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      sameSite: process.env.SERVER_ENV === "production" ? "none" : "lax",
      secure: process.env.SERVER_ENV === "production",
    },
  })
);

/**
 * Basic test routes
 */
app.get("/", (req, res) => {
  res.send("Server running");
});

app.get("/lab5/welcome", (req, res) => {
  res.send("Welcome to Lab 5");
});

/**
 * KAMBAZ ROUTES (IMPORTANT ORDER)
 */
UserRoutes(app);
CourseRoutes(app);
ModuleRoutes(app);
EnrollmentRoutes(app); // <-- THIS WAS THE MISSING PIECE

/**
 * LAB ROUTES
 */
PathParameters(app);
QueryParameters(app);
WorkingWithObjects(app);
WorkingWithArrays(app);
AssignmentsApi(app);
CoursesApi(app);

/**
 * Start server
 */
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});