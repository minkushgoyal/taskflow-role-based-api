const Task = require("../models/Task");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

const buildTaskFilter = (user) => {
  return user.role === "admin" ? {} : { createdBy: user._id };
};

const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find(buildTaskFilter(req.user))
    .populate("createdBy", "name email role")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: tasks.length,
    tasks
  });
});

const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create({
    title: req.body.title,
    description: req.body.description,
    status: req.body.status,
    priority: req.body.priority,
    dueDate: req.body.dueDate || null,
    createdBy: req.user._id
  });

  res.status(201).json({
    success: true,
    message: "Task created",
    task
  });
});

const updateTask = asyncHandler(async (req, res, next) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return next(new ApiError("Task not found", 404));
  }

  const ownsTask = task.createdBy.toString() === req.user._id.toString();
  if (!ownsTask && req.user.role !== "admin") {
    return next(new ApiError("You can only update your own tasks", 403));
  }

  task.title = req.body.title ?? task.title;
  task.description = req.body.description ?? task.description;
  task.status = req.body.status ?? task.status;
  task.priority = req.body.priority ?? task.priority;
  task.dueDate = req.body.dueDate === "" ? null : req.body.dueDate ?? task.dueDate;

  await task.save();

  res.status(200).json({
    success: true,
    message: "Task updated",
    task
  });
});

const deleteTask = asyncHandler(async (req, res, next) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return next(new ApiError("Task not found", 404));
  }

  const ownsTask = task.createdBy.toString() === req.user._id.toString();
  if (!ownsTask && req.user.role !== "admin") {
    return next(new ApiError("You can only delete your own tasks", 403));
  }

  await task.deleteOne();

  res.status(200).json({
    success: true,
    message: "Task deleted"
  });
});

module.exports = { getTasks, createTask, updateTask, deleteTask };
