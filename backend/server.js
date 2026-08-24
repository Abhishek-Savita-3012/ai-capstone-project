const app = require("./src/app");
const config = require("./src/config/env");

app.listen(config.port, () => {
  console.log(`
=================================
 Capstone API Server
=================================
 Environment: ${config.nodeEnv}
 Port: ${config.port}
 URL: http://localhost:${config.port}
 Health: http://localhost:${config.port}/api/health
=================================
  `);
});