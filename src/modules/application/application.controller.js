const applicationService = require("./application.service");

const createApplication = async (req, res, next) => {
  try {
    const result = await applicationService.createApplication(req.body);

    res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createApplication,
};
