const mongoose = require("mongoose");

const ApplicationSchema = new mongoose.Schema(
  {
    job_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },
    name: { type: String, required: true },
    email: { type: String, required: true },
    resume_link: { type: String, required: true },
    cover_note: { type: String, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Application", ApplicationSchema);
