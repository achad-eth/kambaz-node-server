import "dotenv/config";
import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import session from "express-session";

import UserRoutes from "./kambaz/users/routes.js";
import CourseRoutes from "./kambaz/courses/routes.js";
import ModuleRoutes from "./kambaz/modules/routes.js";
import EnrollmentRoutes from "./kambaz/enrollments/routes.js";
import AssignmentRoutes from "./kambaz/assignments/routes.js";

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

app.set("trust proxy", 1);

/**
 * CORS (must come BEFORE session)
 */
app.use(
  cors({
    origin: function (origin, callback) {
      const allowed = [
        "http://localhost:3000",
        process.env.CLIENT_URL,
      ].filter(Boolean);
      if (!origin || allowed.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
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
    proxy: true,
    cookie: {
      httpOnly: true,
      secure: process.env.SERVER_ENV === "production",
      sameSite: process.env.SERVER_ENV === "production" ? "none" : "lax",
    },
  })
);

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
EnrollmentRoutes(app);
AssignmentRoutes(app);

/**
 * LAB ROUTES
 */
PathParameters(app);
QueryParameters(app);
WorkingWithObjects(app);
WorkingWithArrays(app);
AssignmentsApi(app);
CoursesApi(app);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});