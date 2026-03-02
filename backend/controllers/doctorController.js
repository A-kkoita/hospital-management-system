const db = require("../config/db");

exports.getAll = (req, res) => {
  db.query("SELECT * FROM doctor", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

exports.createDoctor = (req, res) => {
  const { FirstName, LastName, Specialization, Telephone, departmentCode } = req.body;

  db.query(
    "INSERT INTO doctor (FirstName,LastName,Specialization,Telephone,departmentCode) VALUES (?,?,?,?,?)",
    [FirstName, LastName, Specialization, Telephone, departmentCode],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Doctor added successfully" });
    }
  );
};

exports.deleteDoctor = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM doctor WHERE doctorID=?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Doctor deleted successfully" });
  });
};