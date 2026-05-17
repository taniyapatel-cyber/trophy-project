const express = require("express");

const router = express.Router();

const {

  addEntry,

  getAllEntries,

  getSingleEntry,

  updateEntry,

  deleteEntry,

} = require(
  "../controllers/journalController"
);

const authMiddleware =
require("../middleware/authmiddleware");


// CREATE
router.post(

  "/add-entry",

  authMiddleware,

  addEntry

);


// READ ALL
router.get(

  "/all-entries",

  authMiddleware,

  getAllEntries

);


// READ SINGLE
router.get(

  "/single-entry/:id",

  authMiddleware,

  getSingleEntry

);


// UPDATE
router.put(

  "/update-entry/:id",

  authMiddleware,

  updateEntry

);


// DELETE
router.delete(

  "/delete-entry/:id",

  authMiddleware,

  deleteEntry

);

module.exports = router;