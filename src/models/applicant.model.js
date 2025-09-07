import JobModel from "./job.model.js";
export default class ApplicantModel {
  constructor(applicantId, name, email, contact, resumePath) {
    this.applicantId = applicantId;
    this.name = name;
    this.email = email;
    this.contact = contact;
    this.resumePath = resumePath;
  }

  static generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  static getApplicants(id) {
    let errors = [];
    let applicants;
    const jobs = JobModel.getAllJobs();
    const job = jobs.find((u) => u.id == id);
    if (!job) {
      errors.push("Job Not Found");
      return {
        job,
        applicants,
        errors,
      };
    }
    applicants = job.applicants;
    return { job, applicants, errors };
  }

  static addApplicant(id, payload) {
    let { name, email, contact, resumePath } = payload;
    let errors = [];
    let jobs = JobModel.getAllJobs();
    let job = jobs.find((u) => u.id == id);
    let applicantId = JobModel.generateId();
    let newApplicant = new ApplicantModel(
      applicantId,
      name,
      email,
      contact,
      resumePath
    );
    job.applicants.push(newApplicant);
    return newApplicant;
  }
 
  static getApplicantById(id, applicantId) {
    let errors = [];
    const jobs = JobModel.getAllJobs();
    const job = jobs.find((u) => u.id == id);
    if (!job) {
      errors.push("Job Not Found");
      return {
        job,
        errors,
      };
    }
    let applicants = job.applicants;
    let applicant = applicants.find((u) => u.applicantId == applicantId);
    if (!applicant) {
      errors.push("No Applicant Found");
      return { applicant, errors };
    }
    return { applicant, errors };
  }

  static updateApplicantById(id, applicantId, payload) {
    let isUpdated = false;
    let { name, email, contact, resumePath } = payload;
    let errors = [];
    let jobs = JobModel.getAllJobs();
    let job = jobs.find((u) => u.id == id);
    if (!job) {
      errors.push("Job Not Found");
      return {
        isUpdated,
        errors,
      };
    }
    let applicants = job.applicants;
    let applicant = applicants.find((u) => u.applicantId == applicantId);
    if (!applicant) {
      errors.push("No Applicant Found");
      return { isUpdated, errors };
    }
    applicant.name = name;
    applicant.email = email;
    applicant.contact = contact;
    applicant.resumePath = resumePath;
    isUpdated = true;
    return { isUpdated, errors };
  }
  static deleteApplicantById(id, applicantId) {
    let isDeleted = false;
    let errors = [];
    let jobs = JobModel.getAllJobs();
    let job = jobs.find((u) => u.id == id);
    if (!job) {
      errors.push("Job Not Found");
      return {
        isDeleted,
        errors,
      };
    }
    let applicants = job.applicants;
    let applicantIndex = applicants.findIndex(
      (u) => u.applicantId == applicantId
    );
    if (applicantIndex == -1) {
      errors.push("No Applicant Found");
      return { isDeleted, errors };
    }
    applicants.splice(applicantIndex, 1);
    isDeleted = true;
    return { isDeleted, errors };
  }
}
var applicants = [
  {
    applicantId: "100",
    name: "Jane Doe",
    email: "jane.doe@example.com",
    contact: "123-456-7890",
    resumePath: "/pdf/3d8c6a967c15da8cffeee14d7ae7bb44",
  },
  {
    applicantId: "101",
    name: "John Smith",
    email: "john.smith@example.com",
    contact: "987-654-3210",
    resumePath: "/pdf/3d8c6a967c15da8cffeee14d7ae7bb44",
  },
  {
    applicantId: "102",
    name: "Emily White",
    email: "emily.white@example.com",
    contact: "555-123-4567",
    resumePath: "/pdf/3d8c6a967c15da8cffeee14d7ae7bb44",
  },
];
