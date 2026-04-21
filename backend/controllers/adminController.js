const Task = require("../models/Task");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

const deleteAllTasks = asyncHandler(async (_req, res) => {
  const result = await Task.deleteMany({});

  res.status(200).json({
    success: true,
    message: "All tasks deleted",
    deletedCount: result.deletedCount
  });
});

const deleteAllUsers = asyncHandler(async (req, res) => {
  const result = await User.deleteMany({ _id: { $ne: req.user._id } });

  res.status(200).json({
    success: true,
    message: "All users except current admin deleted",
    deletedCount: result.deletedCount
  });
});

module.exports = { deleteAllTasks, deleteAllUsers };
