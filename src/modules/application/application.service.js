const Application = require("./application.model");
const Job = require("../job/job.model");

const createApplication = async (payload) => {
  // 🔎 Check if job exists
  const jobExists = await Job.findById(payload.job_id);

  if (!jobExists) {
    throw new Error("Job not found");
  }

  const result = await Application.create(payload);
  return result;
};

module.exports = {
  createApplication,
};
