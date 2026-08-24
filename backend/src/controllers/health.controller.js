const getHealthStatus = (req, res) => {
  res.status(200).json({
    success: true,
    status: "OK",
    message: "Capstone API is running successfully.",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
  });
};

module.exports = {
  getHealthStatus,
};