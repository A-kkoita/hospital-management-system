// controllers/patientController.js
const db = require("../config/db");

exports.getAll = (req, res) => {
  db.query("SELECT * FROM patient", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

exports.createPatient = (req, res) => {
  const { FirstName, LastName, Address, Telephone, Gender } = req.body;

  db.query(
    "INSERT INTO patient (FirstName,LastName,Address,Telephone,Gender) VALUES (?,?,?,?,?)",
    [FirstName, LastName, Address, Telephone, Gender],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Patient added successfully" });
    }
  );
};

exports.deletePatient = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM patient WHERE patientNumber=?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Patient deleted successfully" });
  });
};