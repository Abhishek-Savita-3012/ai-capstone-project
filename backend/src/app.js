const express = require("express");
const cors = require("cors");

const indexRoutes = require("./routes/index.routes");
const healthRoutes = require("./routes/health.routes");

const {
  notFoundHandler,
  errorHandler,
} = require("./middleware/error.middleware");

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/api", indexRoutes);

app.use("/api/health", healthRoutes);

app.use(notFoundHandler);

app.use(errorHandler);

module.exports = app;