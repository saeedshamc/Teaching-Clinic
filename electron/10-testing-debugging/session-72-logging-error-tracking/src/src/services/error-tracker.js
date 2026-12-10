// Error tracking abstraction — Sentry in production, console in dev.
// To enable Sentry: npm install @sentry/electron && set SENTRY_DSN env var.
const logger = require("./logger");

let sentry = null;

async function init() {
  if (process.env.SENTRY_DSN) {
    try {
      sentry = require("@sentry/electron/main");
      sentry.init({
        dsn: process.env.SENTRY_DSN,
        environment: process.env.NODE_ENV || "development",
        beforeSend(event) {
          // Sanitize sensitive data
          if (event.request?.headers) {
            delete event.request.headers.authorization;
            delete event.request.headers.cookie;
          }
          if (event.user) delete event.user;
          return event;
        },
      });
      logger.info("Sentry initialized");
    } catch (e) {
      logger.warn("Sentry not available:", e.message);
      sentry = null;
    }
  } else {
    logger.info("Sentry disabled (no SENTRY_DSN)");
  }
}

function captureException(error, context = {}) {
  logger.error("Exception captured:", error.message, context);
  if (sentry) {
    sentry.captureException(error, { extra: context });
  }
}

function captureMessage(message, level = "info", context = {}) {
  logger[level === "info" ? "info" : level]("Message:", message, context);
  if (sentry) {
    sentry.captureMessage(message, level);
  }
}

function setUser(user) {
  if (sentry) sentry.setUser(user);
}

module.exports = { init, captureException, captureMessage, setUser };
