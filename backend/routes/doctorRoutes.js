const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const controller = require("../controllers/doctorController");

router.get("/", auth, controller.getAll);
router.post("/", auth, role(["admin"]), controller.createDoctor);
router.delete("/:id", auth, role(["admin"]), controller.deleteDoctor);

module.exports = router;