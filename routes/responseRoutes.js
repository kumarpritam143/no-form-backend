const express = require("express");
const router = express.Router();
const controller = require("../controllers/responseController");

router.post("/", controller.submitResponse);
router.get("/:formId", controller.getResponses);

module.exports = router;
