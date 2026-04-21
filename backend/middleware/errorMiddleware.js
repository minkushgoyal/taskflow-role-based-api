const ApiError = require("../utils/ApiError");

const notFound = (req, _res, next) => {
  next(new ApiError(`Route not found: ${req.originalUrl}`, 404));
};

const errorHandler = (err, _req, res, _next) => {
  let error = err;

  if (err.name === "CastError") {
    error = new ApiError("Resource not found", 404);
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "field";
    error = new ApiError(`${field} already exists`, 409);
  }

  if (err.name === "JsonWebTokenError") {
    error = new ApiError("Invalid token", 401);
  }

  if (err.name === "TokenExpiredError") {
    error = new ApiError("Token has expired", 401);
  }

  if (err.name === "ValidationError") {
    const message = Object.values(err.errors).map((item) => item.message).join(", ");
    error = new ApiError(message, 400);
  }

  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: error.isOperational ? error.message : "Internal server error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack })
  });
};

module.exports = { notFound, errorHandler };
