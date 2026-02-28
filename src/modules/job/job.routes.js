const express = require("express");
const router = express.Router();
const controller = require("./job.controller");
const validateRequest = require("../../middlewares/validateRequest");
const { createJobSchema } = require("./job.validation");

router.get("/", controller.getAllJobs);
router.get("/:id", controller.getSingleJob);
router.post("/", validateRequest(createJobSchema), controller.createJob);
router.delete("/:id", controller.deleteJob);

module.exports = router;
