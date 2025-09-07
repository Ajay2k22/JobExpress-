export default class JobModel {
  constructor(
    id,
    jobCategory,
    jobDesignation,
    jobLocation,
    companyName,
    companyDesc,
    salary,
    applyBy,
    skillsRequired,
    numberOfOpening,
    jobPosted,
    applicants
  ) {
    this.id = id;
    this.jobCategory = jobCategory;
    this.jobDesignation = jobDesignation;
    this.jobLocation = jobLocation;
    this.companyName = companyName;
    this.companyDesc = companyDesc;
    this.salary = salary;
    this.applyBy = applyBy;
    this.skillsRequired = skillsRequired;
    this.numberOfOpening = numberOfOpening;
    this.jobPosted = jobPosted;
    this.applicants = applicants;
  }

  static generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  static getAllJobs() {
    return jobs;
  }
  static searchJobs(searchText) {
    const lowerSearchText = searchText.toLowerCase();
    return jobs.filter(
      (job) =>
        job.companyName.toLowerCase().includes(lowerSearchText) ||
        job.jobDesignation.toLowerCase().includes(lowerSearchText) ||
        job.jobCategory.toLowerCase().includes(lowerSearchText)
    );
  }

  static createJob(payload) {
    let {
      jobCategory,
      jobDesignation,
      companyDesc,
      jobLocation,
      companyName,
      salary,
      applyBy,
      skillsRequired,
      numberOfOpening,
    } = payload;

    let today = new Date();

    let year = today.getFullYear();
    let month = today.getMonth() + 1; // Add 1 because getMonth() is 0-indexed
    let day = today.getDate();

    const id = JobModel.generateId();
    const jobPosted = `${day}/${month}/${year}`;
    const applicants = [];

    let trimmedSkills = skillsRequired.trim();
    let skillsArray = trimmedSkills.split(/\s+/);

    skillsRequired = skillsArray;
    const createNewJob = new JobModel(
      id,
      jobCategory,
      jobDesignation,
      jobLocation,
      companyName,
      companyDesc,
      salary,
      applyBy,
      skillsRequired,
      numberOfOpening,
      jobPosted,
      applicants
    );

    jobs.push(createNewJob);
    return createNewJob;
  }

  static getJobById(id) {
    const job = jobs.find((u) => u.id == id);
    return job;
  }

  static updateJobById(id, updatePayload) {
    const job = jobs.find((u) => u.id == id);
    if (!job) {
      return false;
    }
    const {
      jobCategory,
      jobDesignation,
      jobLocation,
      companyName,
      salary,
      applyBy,
      skillsRequired,
      companyDesc,
      numberOfOpening,
      applicants,
    } = updatePayload;

    job.jobCategory = jobCategory;
    job.jobDesignation = jobDesignation;
    job.jobLocation = jobLocation;
    job.companyName = companyName;
    job.companyDesc = companyDesc;
    job.salary = salary;
    job.applyBy = applyBy;

    const trimmedSkills = skillsRequired.trim();
    const skillsArray = trimmedSkills.split(/\s+/);

    job.skillsRequired = skillsArray;
    job.numberOfOpening = numberOfOpening;
    job.applicants = applicants ? applicants : job.applicants;

    return true;
  }

  static deleteJobById(id) {
    const index = jobs.findIndex((u) => u.id == id);
    if (index == -1) {
      return false;
    }
    jobs.splice(index, 1);
    return true;
  }
}

var jobs = [
  {
    id: "3649698349",
    jobCategory: "Software Development",
    jobDesignation: "Full Stack Developer",
    jobLocation: "Bangalore, India",
    companyName: "Tech Innovators Inc.",
    companyDesc: "Reliable software for an unpredictable world.",
    salary: "₹12,00,000 - ₹18,00,000",
    applyBy: "2025-09-15",
    skillsRequired: ["JavaScript", "React", "Node.js", "MongoDB", "AWS"],
    numberOfOpening: 2,
    jobPosted: "2025-08-25",
    applicants: [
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
    ],
  },
  {
    id: "747962498",
    jobCategory: "Data Science",
    jobDesignation: "Data Analyst",
    jobLocation: "Pune, India",
    companyName: "Data Insights Ltd.",
    companyDesc: "Building the future, one line of code at a time.",
    salary: "₹8,00,000 - ₹12,00,000",
    applyBy: "2025-09-20",
    skillsRequired: ["Python", "SQL", "Tableau", "R", "Data Visualization"],
    numberOfOpening: 1,
    jobPosted: "2025-08-28",
    companyDesc: "Empowering your workflow. Simplifying your success.",
    applicants: [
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
    ],
  },
  {
    id: "8724874",
    jobCategory: "Marketing",
    jobDesignation: "Digital Marketing Specialist",
    jobLocation: "Mumbai, India",
    companyName: "Creative Solutions Co.",
    companyDesc: "Reliable software for an unpredictable world.",
    salary: "₹6,00,000 - ₹9,00,000",
    applyBy: "2025-09-10",
    skillsRequired: [
      "SEO",
      "SEM",
      "Social Media Marketing",
      "Content Creation",
      "Google Analytics",
    ],
    numberOfOpening: 3,
    jobPosted: "2025-08-20",
    applicants: [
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
    ],
  },
];
