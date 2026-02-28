const { z } = require("zod");

const createApplicationSchema = z.object({
  job_id: z.string().min(1, "Job ID is required"),
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email format"),
  resume_link: z.string().url("Invalid resume URL"),
  cover_note: z.string().min(1, "Cover note is required"),
});

module.exports = {
  createApplicationSchema,
};
