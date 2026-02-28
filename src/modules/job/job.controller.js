const jobService = require("./job.service");

const createJob = async (req, res, next) => {
  try {
    const result = await jobService.createJob(req.body);
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

const getAllJobs = async (req, res, next) => {
  try {
    const result = await jobService.getAllJobs(req.query);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

const getSingleJob = async (req, res, next) => {
  try {
    const result = await jobService.getSingleJob(req.params.id);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

const deleteJob = async (req, res, next) => {
  try {
    await jobService.deleteJob(req.params.id);
    res.json({ success: true, message: "Job deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createJob,
  getAllJobs,
  getSingleJob,
  deleteJob,
};
