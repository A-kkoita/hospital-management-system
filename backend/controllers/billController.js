const db = require("../config/db");

exports.getAll = (req, res) => {
  db.query("SELECT * FROM bill", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

exports.createBill = (req, res) => {
  const { patientNumber, doctorID, ConsultationFee, LaboratoryFee } = req.body;

  const total = (parseFloat(ConsultationFee)||0) + (parseFloat(LaboratoryFee)||0);

  db.query(
    "INSERT INTO bill (patientNumber,doctorID,ConsultationFee,LaboratoryFee,TotalAmount) VALUES (?,?,?,?,?)",
    [patientNumber, doctorID, ConsultationFee, LaboratoryFee, total],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Bill created successfully", TotalAmount: total });
    }
  );
};

exports.deleteBill = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM bill WHERE PaymentNumber=?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Bill deleted successfully" });
  });
};