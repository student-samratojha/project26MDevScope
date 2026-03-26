const userModel = require("../db/models/user.model");
const savedProfileModel = require("../db/models/savedProfile.model");
const searchHistoryModel = require("../db/models/searchHistory.model");
const { regAuditing } = require("./auth.controller");

async function saveProfile(req, res) {
  try {
    const { id } = req.body;

    const history = await searchHistoryModel.findById(id);

    if (!history) {
      await regAuditing(req, "Save Profile Failed - History Not Found");

      return res.render("errorPage", {
        message: "History Not Found",
      });
    }

    const existingProfile = await savedProfileModel.findOne({
      userId: req.user._id,
      githubUsername: history.githubUsername,
      isDeleted: false,
    });

    if (existingProfile) {
      return res.redirect("/secure/user?alreadySaved=true");
    }

    await savedProfileModel.create({
      userId: req.user._id,
      githubUsername: history.githubUsername,
      profileName: history.profileName,
      followers: history.followers,
      following: history.following,
      repos: history.repos,
      profileUrl: history.profileUrl,
      avatar: history.avatar,
    });

    await regAuditing(req, `Profile Saved - ${history.githubUsername}`);

    res.redirect("/secure/user?save=success");
  } catch (err) {
    console.log(err);

    await regAuditing(req, "Save Profile Failed");

    res.render("errorPage", {
      message: "Something Went Wrong",
    });
  }
}

async function deleteProfile(req, res) {
  try {
    const { id } = req.body;

    const profile = await savedProfileModel.findById(id);

    if (!profile) {
      await regAuditing(req, "Delete Profile Failed - Profile Not Found");
      return res.render("errorPage", {
        message: "Profile Not Found",
      });
    }
    if (
      profile.userId.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      await regAuditing(req, "Delete Profile Failed - Not Authorized");
      return res.render("errorPage", {
        message: "Not Authorized",
      });
    }
    profile.isDeleted = true;
    await profile.save();

    await regAuditing(req, "Delete Profile Successful");

    res.redirect(`/secure/${req.user.role}?delete=success`);
  } catch (err) {
    console.log(err);
    res.render("errorPage", {
      message: "Something Went Wrong",
    });
  }
}

module.exports = {
  saveProfile,
  deleteProfile,
};
