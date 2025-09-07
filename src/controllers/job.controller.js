import JobModel from "../models/job.model.js";
export default class JobController {
  getAllJobs = (req, res) => {
    const jobs = JobModel.getAllJobs();
    return res.render("job-listing", {
      jobs,
      userEmail: req.session.userEmail,
      name: req.session.name,
    });
    // return res.status(201).send(jobs);
  };

  createJob = (req, res) => {
    const job = JobModel.createJob(req.body);
    return this.getAllJobs(req, res);
  };

  getJobById = (req, res) => {
    const job = JobModel.getJobById(req.params.id);
    if (job) {
      return res.render("job-details", {
        job,
        userEmail: req.session.userEmail,
        name: req.session.name,
      });
      return res.status(201).send(job);
    } else {
      return res.status(201).send("No Job Found");
    }
  };

  updateJobById = (req, res) => {
    const job = JobModel.updateJobById(req.params.id, req.body);
    if (job) {
      return res.redirect("/jobs");
    } else {
      return res.status(201).send("No Job Found to Update");
    }
  };

  deleteJobById = (req, res) => {
    const job = JobModel.deleteJobById(req.params.id);
    if (job) {
      return res.redirect("/jobs");
    } else {
      return res.status(201).send("No Job Found to Delete.");
    }
  };

  renderUpdateForm = (req, res) => {
    let id = req.params.id;
    const job = JobModel.getJobById(id);
    return res.render("update-job", {
      job: job,
    });
  };
  renderNewForm = (req, res) => {
    return res.render("new-job", {
      userEmail: req.session.userEmail,
      name: req.session.name,
    });
  };

  updateJob = (req, res) => {};

  renderDeleteJob = (req, res) => {
    res.send("Delete job by ID (GET)");
  };
  search = (req, res) => {
    const jobs = JobModel.searchJobs(req.params.text);
    return res.render("job-listing", {
      jobs,
      userEmail: req.session.userEmail,
      name: req.session.name,
    });
  };
}
