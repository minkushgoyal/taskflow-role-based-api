const express = require("express");
const { deleteAllTasks, deleteAllUsers } = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const { restrictTo } = require("../middleware/roleMiddleware");

const router = express.Router();

router.use(protect, restrictTo("admin"));

/**
 * @swagger
 * /admin/tasks:
 *   delete:
 *     summary: Delete all tasks, admin only
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All tasks deleted
 */
router.delete("/tasks", deleteAllTasks);

/**
 * @swagger
 * /admin/users:
 *   delete:
 *     summary: Delete all users except the current admin, admin only
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Users deleted
 */
router.delete("/users", deleteAllUsers);

module.exports = router;
