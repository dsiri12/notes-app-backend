import app from "./app.js";
import { logger } from "./src/config/logger.js";

const PORT = 3000

const server = app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});

process.on("SIGINT", () => {
  logger.info("SIGINT received. Shutting down...");
  server.close();
});
