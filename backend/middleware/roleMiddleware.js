const ApiError = require("../utils/ApiError");

const restrictTo = (...roles) => {
  return (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new ApiError("You do not have permission to perform this action", 403));
    }

    next();
  };
};

module.exports = { restrictTo };
