const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const controller = require("../controllers/patientController");

router.get("/", auth, controller.getAll);
router.post("/", auth, role(["admin","receptionist"]), controller.createPatient);
router.delete("/:id", auth, role(["admin"]), controller.deletePatient);

module.exports = router;