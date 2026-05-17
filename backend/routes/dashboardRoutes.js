const express = require("express");

const router = express.Router();

const {

  getDashboard,

} = require(
  "../controllers/dashboardController"
);

const authMiddleware =
require("../middleware/authmiddleware");


// DASHBOARD ROUTE
router.get(

  "/stats",

  authMiddleware,

  getDashboard

);

module.exports = router;