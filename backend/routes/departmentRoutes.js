// routes/departmentRoutes.js
const router = require("express").Router();
const auth = require("../middleware/authMiddleware"); // optional if using auth
const role = require("../middleware/roleMiddleware"); // optional if using roles
const controller = require("../controllers/departmentController");

// Get all departments
router.get("/", auth, controller.getAllDepartments);

// Add a new department (admin only)
router.post("/", auth, role(["admin"]), controller.createDepartment);

// Delete department (admin only)
router.delete("/:code", auth, role(["admin"]), controller.deleteDepartment);

module.exports = router;