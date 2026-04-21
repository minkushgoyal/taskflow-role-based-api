const express = require("express");
const { body, param } = require("express-validator");
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

const taskValidation = [
  body("title").trim().isLength({ min: 2, max: 120 }).withMessage("Title must be 2-120 characters"),
  body("description").optional().trim().isLength({ max: 1000 }).withMessage("Description cannot exceed 1000 characters"),
  body("status").optional().isIn(["pending", "in-progress", "completed"]).withMessage("Invalid status"),
  body("priority").optional().isIn(["low", "medium", "high"]).withMessage("Invalid priority"),
  body("dueDate").optional({ checkFalsy: true }).isISO8601().withMessage("Due date must be a valid date")
];

const updateTaskValidation = [
  body("title").optional().trim().isLength({ min: 2, max: 120 }).withMessage("Title must be 2-120 characters"),
  body("description").optional().trim().isLength({ max: 1000 }).withMessage("Description cannot exceed 1000 characters"),
  body("status").optional().isIn(["pending", "in-progress", "completed"]).withMessage("Invalid status"),
  body("priority").optional().isIn(["low", "medium", "high"]).withMessage("Invalid priority"),
  body("dueDate").optional({ checkFalsy: true }).isISO8601().withMessage("Due date must be a valid date")
];

const idValidation = [param("id").isMongoId().withMessage("Invalid task id")];

/**
 * @swagger
 * /tasks:
 *   get:
 *     summary: Get tasks for current user, or all tasks for admin
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of tasks
 *   post:
 *     summary: Create a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Task created
 */
router.route("/")
  .get(protect, getTasks)
  .post(protect, taskValidation, validateRequest, createTask);

/**
 * @swagger
 * /tasks/{id}:
 *   put:
 *     summary: Update a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task updated
 *   delete:
 *     summary: Delete a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Task deleted
 */
router.route("/:id")
  .put(protect, idValidation, updateTaskValidation, validateRequest, updateTask)
  .delete(protect, idValidation, validateRequest, deleteTask);

module.exports = router;
