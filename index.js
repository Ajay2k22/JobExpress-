import express from "express";
import path from "path";
import expressEjsLayouts from "express-ejs-layouts";
import session from "express-session";
import cookieParser from "cookie-parser";
import JobController from "./src/controllers/job.controller.js";
import AuthController from "./src/controllers/auth.controller.js";
import ErrorController from "./src/controllers/error.controller.js";
import ApplicantController from "./src/controllers/applicant.controller.js";
import { uploadFile } from "./src/middlewares/file-upload.middleware.js";

let app = express();
//serve static files
app.use(express.static("public"));
app.use(express.json()); // for JSON
//set cookie-parser
app.use(cookieParser());
//add session
app.use(
  session({
    secret: "JobExpress@2k25",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false },
  })
);

//set view engines
app.set("view engine", "ejs");
// app.set("views", path.join(path.resolve(), "src", "views"));
app.set("views", path.join(path.resolve(), "src", "views"));
//parse req body
app.use(express.urlencoded({ extended: true }));

//set ejs layouts
app.use(expressEjsLayouts);

const jobController = new JobController();
const authController = new AuthController();
const errorController = new ErrorController();
const applicantController = new ApplicantController();

// ---------------- AUTH ROUTES ----------------
app.post("/register", authController.register);
app.get("/register", authController.renderRegister);
app.get("/", authController.renderLogin);
app.post("/login", authController.login);
app.get("/logout", authController.logout);
app.get("/home", authController.landing);

// ---------------- JOB ROUTES ----------------
app.get("/jobs", jobController.getAllJobs);
app.post("/jobs", jobController.createJob);
app.get("/postJob", jobController.renderNewForm);
app.get("/jobs/:id", jobController.getJobById);
app.put("/jobs/:id", jobController.updateJobById);
app.delete("/jobs/:id", jobController.deleteJobById);

// ---------------- APPLICANT ROUTES ----------------
app.get("/jobs/:id/applicants", applicantController.getApplicants);
app.post(
  "/jobs/:id/applicants",
  uploadFile.single("resumePath"),
  applicantController.addApplicant
);
app.get(
  "/jobs/:id/applicants/:applicantId",
  applicantController.getApplicantById
);
app.put(
  "/jobs/:id/applicants/:applicantId",
  applicantController.updateApplicantById
);
app.delete(
  "/jobs/:id/applicants/:applicantId",
  applicantController.deleteApplicantById
);

// ---------------- JOB UPDATE ROUTES ----------------
app.get("/jobs/:id/update", jobController.renderUpdateForm);
app.post("/jobs/:id/update", jobController.updateJobById);

// ---------------- JOB DELETE ROUTES ----------------
app.get("/jobs/:id/delete", jobController.renderDeleteJob);

// ---------------- JOB DELETE ROUTES ----------------
app.get("/jobs/search/:text", jobController.search);

// ---------------- APPLY ROUTES ----------------
app.post("/apply/:id", authController.applyForJob);

// ---------------- 404 ERROR ROUTE ----------------
app.use(errorController.render404);

// ---------------- START SERVER ----------------
const PORT = 3200;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
