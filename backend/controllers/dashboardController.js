const Journal =
require("../models/journalModel");

const mongoose =
require("mongoose");


// DASHBOARD
const getDashboard = async (
  req,
  res
) => {

  try {

    // TOTAL ENTRIES
    const totalEntries =
      await Journal.countDocuments({

        user: req.user,

      });


    // TOTAL STUDY HOURS
    const totalStudyHours =
      await Journal.aggregate([

        {
          $match: {

            user:
            new mongoose.Types.ObjectId(
              req.user
            ),

          },
        },

        {
          $group: {

            _id: null,

            totalHours: {

              $sum:
              "$studyDuration",

            },

          },
        },

      ]);


    // RECENT TOPICS
    const recentTopics =
      await Journal.find({

        user: req.user,

      })

      .sort({
        createdAt: -1,
      })

      .limit(5)

      .select("topicName");


    // PRODUCTIVITY OVERVIEW
    const productivityOverview =
      await Journal.aggregate([

        {
          $match: {

            user:
            new mongoose.Types.ObjectId(
              req.user
            ),

          },
        },

        {
          $group: {

            _id:
            "$difficultyLevel",

            total: {
              $sum: 1,
            },

          },
        },

      ]);


    // WEEKLY LEARNING SUMMARY
    const weeklyLearningSummary =
      await Journal.aggregate([

        {
          $match: {

            user:
            new mongoose.Types.ObjectId(
              req.user
            ),

          },
        },

        {
          $group: {

            _id: {

              week: {
                $week:
                "$createdAt",
              },

            },

            totalHours: {

              $sum:
              "$studyDuration",

            },

          },
        },

      ]);


    // FINAL RESPONSE
    res.status(200).json({

      totalEntries,

      totalStudyHours:
      totalStudyHours[0]
      ?.totalHours || 0,

      recentTopics,

      productivityOverview,

      weeklyLearningSummary,

    });

  } catch (error) {

    res.status(500).json({

      message: error.message,

    });

  }

};

module.exports = {
  getDashboard,
};