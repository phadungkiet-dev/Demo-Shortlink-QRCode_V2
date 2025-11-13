const express = require("express");
const helmet = require("helmet");
const compression = require("compression");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const logger = require("./utils/logger");
const routes = require("./routes");
const errorMiddleware = require("./middlewares/error.middleware");
const config = require("./config");

const app = express();

app.use(helmet());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(logger);

app.use(cors({ origin: config.clientUrl, credentials: true }));
app.set("trust proxy", 1);

// Basic rate limit (tighten later per endpoint)
app.use("/api/", rateLimit({ windowMs: 60 * 1000, max: 120 }));

app.use("/api", routes);

// 404 handler for API
app.use("/api", (req, res) => {
  res
    .status(404)
    .json({ error: { code: "NOT_FOUND", message: "Route not found" } });
});

// Error handler
app.use(errorMiddleware);

module.exports = app;
