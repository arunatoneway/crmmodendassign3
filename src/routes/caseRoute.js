const express = require("express");
const caseController = require("../controllers/caseController");
const validateuser = require("../middleware/validateuser");
const router = express.Router();

router.post("/",validateuser, caseController.createcase);
router.get("/",validateuser, caseController.getcase);
router.get("/:id",validateuser, caseController.searchcase);
router.put("/:id",validateuser, caseController.updatecase);
router.delete("/:id",validateuser, caseController.deletecase);

module.exports = router;
