const express = require("express");
const cors = require("cors");

const jobRoutes = require("./modules/job/job.routes");
const applicationRoutes = require("./modules/application/application.routes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);

app.use(errorHandler);

app.get("/", (req, res) => {
  res.json({
    message: "Hello world",
  });
});

module.exports = app;
