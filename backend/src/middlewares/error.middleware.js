// Unified error responder
module.exports = function errorMiddleware(err, req, res, next) {
  const status = err.status || 500;
  const code = err.code || "INTERNAL_ERROR";
  const message = err.publicMessage || err.message || "Unexpected error";
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.error("[ERROR]", err);
  }
  res.status(status).json({ error: { code, message } });
};
