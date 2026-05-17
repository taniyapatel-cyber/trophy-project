const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authmiddleware");

router.get(

  "/dashboard",

  authMiddleware,

  (req, res) => {

    res.json({

      message:
      "Protected Dashboard Accessed",

      userId: req.user,

    });

  }

);

module.exports = router;