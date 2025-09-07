import ApplicantModel from "../models/applicant.model.js";
export default class ApplicantController {
  getApplicants = (req, res) => {
    let id = req.params.id;
    const result = ApplicantModel.getApplicants(id);
    let { applicants, errors } = result;
    if (applicants && errors.length == 0) {
      return res.render("applicant-list", {
        applicants,
        userEmail: req.session.userEmail,
      });
      return res.status(201).send(applicants);
    } else {
      return res.status(500).send(errors[0]);
    }
  };

  addApplicant = (req, res) => {
    let id = req.params.id;
    req.body.resumePath = "/pdf/" + req.file.filename;
    const applicants = ApplicantModel.addApplicant(id, req.body);
    return res.redirect("/jobs");
  };

  getApplicantById = (req, res) => {
    const id = req.params.id;
    const applicantId = req.params.applicantId;
    const { job, applicant, errors } = ApplicantModel.getApplicantById(
      id,
      applicantId
    );
    if (applicant && errors.length == 0) {
      return res.status(201).send(applicant);
    } else {
      return res.status(201).send(errors[0]);
    }
  };

  updateApplicantById = (req, res) => {
    const id = req.params.id;
    const applicantId = req.params.applicantId;
    const { isUpdated, errors } = ApplicantModel.updateApplicantById(
      id,
      applicantId,
      req.body
    );
    if (isUpdated && errors.length == 0) {
      return res.status(201).send(isUpdated);
    } else {
      return res.status(201).send(errors[0]);
    }
  };

  deleteApplicantById = (req, res) => {
    const id = req.params.id;
    const applicantId = req.params.applicantId;
    const { isDeleted, errors } = ApplicantModel.deleteApplicantById(
      id,
      applicantId
    );
    if (isDeleted && errors.length == 0) {
      return res.status(201).send(isDeleted);
    } else {
      return res.status(201).send(errors[0]);
    }
  };

  applyForJob = (req, res) => {
    res.send("Apply to job with resume upload");
  };
}
