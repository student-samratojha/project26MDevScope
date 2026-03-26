const auditModel = require("../db/models/audit.model");
const userModel = require("../db/models/user.model");
const searchHistoryModel = require("../db/models/searchHistory.model");
const savedProfileModel = require("../db/models/savedProfile.model");
const { regAuditing } = require("./auth.controller");
async function getAdminDashboard(req, res) {
  try {
    const users = await userModel.find({ role: "user" });
    const searchHistories = await searchHistoryModel.find().populate("userId");
    const savedProfiles = await savedProfileModel.find().populate("userId");
    const audits = await auditModel
      .find()
      .sort({ createdAt: -1 })
      .limit(10)
      .populate("user");
    res.render("adminDash", {
      users,
      audits,
      searchHistories,
      savedProfiles,
      admin: req.user,
    });
  } catch (err) {
    console.log(err);
    res.render("errorPage", { message: "Something Went Wrong" });
  }
}

async function deleteUser(req, res) {
  try {
    const { id } = req.body;
    const user = await userModel.findById(id);
    if (!user) {
      await regAuditing(req, "Delete User Failed-User Not Found");
      return res.render("errorPage", { message: "User Not Found" });
    }
    await savedProfileModel.updateMany({ userId: id }, { isDeleted: true });
    await searchHistoryModel.updateMany({ userId: id }, { isDeleted: true });
    user.isDeleted = true;
    await user.save();
    await regAuditing(req, "Delete User Successfull");
    res.redirect("/secure/admin?delete=success");
  } catch (err) {
    console.log(err);
    res.render("errorPage", { message: "Something Went Wrong" });
  }
}

async function restoreUser(req, res) {
  try {
    const { id } = req.body;
    const user = await userModel.findById(id);
    if (!user) {
      await regAuditing(req, "Restore User Failed-User Not Found");
      return res.render("errorPage", { message: "User Not Found" });
    }
    await savedProfileModel.updateMany({ userId: id }, { isDeleted: false });
    await searchHistoryModel.updateMany({ userId: id }, { isDeleted: false });
    user.isDeleted = false;
    await user.save();
    await regAuditing(req, "Restore User Successfull");
    res.redirect("/secure/admin?restore=success");
  } catch (err) {
    console.log(err);
    res.render("errorPage", { message: "Something Went Wrong" });
  }
}

async function getUserDashboard(req, res) {
  try {
    const savedProfiles = await savedProfileModel
      .find({
        userId: req.user._id,
        isDeleted: false,
      })
      .populate("userId");
    res.render("userDashboard", {
      savedProfiles,
      user: req.user,
    });
  } catch (err) {
    console.log(err);
    res.render("errorPage", { message: "Something Went Wrong" });
  }
}

module.exports = {
  getAdminDashboard,
  deleteUser,
  restoreUser,
  getUserDashboard,
};
