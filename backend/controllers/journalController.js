const Journal =
require("../models/journalModel");


// CREATE ENTRY
const addEntry = async (
  req,
  res
) => {

  try {

    const {

      topicName,

      description,

      studyDuration,

      difficultyLevel,

    } = req.body;

    const entry =
      await Journal.create({

        user: req.user,

        topicName,

        description,

        studyDuration,

        difficultyLevel,

      });

    res.status(201).json({

      message:
      "Entry Added Successfully",

      entry,

    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// VIEW ALL ENTRIES
const getAllEntries = async (
  req,
  res
) => {

  try {

    const entries =
      await Journal.find({

        user: req.user,

      });

    res.status(200).json(entries);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// VIEW SINGLE ENTRY
const getSingleEntry = async (
  req,
  res
) => {

  try {

    const entry =
      await Journal.findById(
        req.params.id
      );

    if (!entry) {

      return res.status(404).json({
        message: "Entry Not Found",
      });

    }

    res.status(200).json(entry);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// UPDATE ENTRY
const updateEntry = async (
  req,
  res
) => {

  try {

    const entry =
      await Journal.findById(
        req.params.id
      );

    if (!entry) {

      return res.status(404).json({
        message: "Entry Not Found",
      });

    }

    const updatedEntry =
      await Journal.findByIdAndUpdate(

        req.params.id,

        req.body,

        {
          new: true,
        }

      );

    res.status(200).json({

      message:
      "Entry Updated Successfully",

      updatedEntry,

    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// DELETE ENTRY
const deleteEntry = async (
  req,
  res
) => {

  try {

    const entry =
      await Journal.findById(
        req.params.id
      );

    if (!entry) {

      return res.status(404).json({
        message: "Entry Not Found",
      });

    }

    await Journal.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({

      message:
      "Entry Deleted Successfully",

    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

module.exports = {

  addEntry,

  getAllEntries,

  getSingleEntry,

  updateEntry,

  deleteEntry,

};