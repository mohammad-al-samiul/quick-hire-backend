const express = require("express");
const router = express.Router();
const controller = require("./application.controller");
const validateRequest = require("../../middlewares/validateRequest");
const { createApplicationSchema } = require("./application.validation");

router.post(
  "/",
  validateRequest(createApplicationSchema),
  controller.createApplication,
);

module.exports = router;
