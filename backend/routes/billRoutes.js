const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const controller = require("../controllers/billController");

router.get("/", auth, controller.getAll);
router.post("/", auth, role(["admin","accountant"]), controller.createBill);
router.delete("/:id", auth, role(["admin"]), controller.deleteBill);

module.exports = router