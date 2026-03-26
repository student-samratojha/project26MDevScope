const mongoose = require("mongoose");

const savedProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    githubUsername: {
      type: String,
      required: true,
    },

    profileName: {
      type: String,
      default: "",
    },

    followers: {
      type: Number,
      default: 0,
    },

    following: {
      type: Number,
      default: 0,
    },

    repos: {
      type: Number,
      default: 0,
    },

    profileUrl: {
      type: String,
      required: true,
    },

    avatar: {
      type: String,
      required: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("SavedProfile", savedProfileSchema);