const Job = require("./job.model");

const createJob = async (payload) => {
  return await Job.create(payload);
};

const getAllJobs = async (query) => {
  const filter = {};

  if (query.search) {
    filter.title = { $regex: query.search, $options: "i" };
  }

  if (query.location) {
    filter.location = query.location;
  }

  if (query.category) {
    filter.category = query.category;
  }

  return await Job.find(filter).sort({ createdAt: -1 });
};

const getSingleJob = async (id) => {
  return await Job.findById(id);
};

const deleteJob = async (id) => {
  return await Job.findByIdAndDelete(id);
};

module.exports = {
  createJob,
  getAllJobs,
  getSingleJob,
  deleteJob,
};
