const express = require("express");
const customerController = require("../controllers/customerController");
const validateuser = require("../middleware/validateuser");
const router = express.Router();

router.post("/",validateuser, customerController.createcustomer);
router.get("/",validateuser, customerController.getcustomer);
router.get("/:id",validateuser, customerController.searchcustomer);
router.put("/:id",validateuser, customerController.updatecustomer);
router.delete("/:id",validateuser, customerController.deletecustomer);

module.exports = router;
