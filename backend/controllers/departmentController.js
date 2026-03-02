// controllers/departmentController.js
const db = require("../config/db");

// Get all departments
exports.getAllDepartments = (req, res) => {
  db.query("SELECT departmentCode, DepartmentName FROM department", (err, data) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    res.json(data);
  });
};

// Add a new department
exports.createDepartment = (req, res) => {
  const { departmentCode, DepartmentName } = req.body;
  if (!departmentCode || !DepartmentName) {
    return res.status(400).json({ message: "Both code and name are required" });
  }

  db.query(
    "INSERT INTO department (departmentCode, DepartmentName) VALUES (?, ?)",
    [departmentCode, DepartmentName],
    (err) => {
      if (err) return res.status(500).json({ message: "Failed to insert department", error: err });
      res.json({ message: "Department added successfully" });
    }
  );
};

// Delete a department
exports.deleteDepartment = (req, res) => {
  const { code } = req.params;
  db.query("DELETE FROM department WHERE departmentCode = ?", [code], (err) => {
    if (err) return res.status(500).json({ message: "Failed to delete department", error: err });
    res.json({ message: "Department deleted successfully" });
  });
};