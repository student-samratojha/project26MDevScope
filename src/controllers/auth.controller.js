const auditModel = require("../db/models/audit.model");
const userModel = require("../db/models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
async function regAuditing(req, action) {
  try {
    const audit = new auditModel({
      user: req.user?._id || null,
      action: action,
      route: req.originalUrl,
      method: req.method,
      ip: req.ip,
      userAgent: req.headers["user-agent"],
    });
    await audit.save();
  } catch (err) {
    console.log(err);
  }
}

async function getRegister(req, res) {
  res.render("register");
}

async function postRegister(req, res) {
  try {
    const { name, email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (user) {
      await regAuditing(req, "Register Failed-User Already Exist");
      return res.render("errorPage", { message: "User Already Exist" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new userModel({ name, email, password: hashedPassword });
    await newUser.save();
    await regAuditing(req, "Register Successfull");
    res.redirect("/auth/login?register=success");
  } catch (err) {
    console.log(err);
    res.render("errorPage", { message: "Something Went Wrong" });
  }
}

async function getLogin(req, res) {
  res.render("login");
}

async function postLogin(req, res) {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      await regAuditing(req, "Login Failed-User Not Found");
      return res.render("errorPage", { message: "User Not Found" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      await regAuditing(req, "Login Failed-Invalid Password");
      return res.render("errorPage", { message: "Invalid Password" });
    }
    if (user.isDeleted) {
      await regAuditing(req, "Login Failed-User Deleted");
      return res.render("errorPage", { message: "User Deleted" });
    }
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );
    await regAuditing(req, "Login Successfull");
    res.cookie("token", token, { httpOnly: true });
    res.redirect(`/secure/${user.role}?Welcome_${user.role}`);
  } catch (err) {
    console.log(err);
    res.render("errorPage", { message: "Something Went Wrong" });
  }
}

async function Logout(req, res) {
  try {
    res.clearCookie("token");
    await regAuditing(req, "Logout Successfull");
    res.redirect("/auth/login?logout=success");
  } catch (err) {
    console.log(err);
    res.render("errorPage", { message: "Something Went Wrong" });
  }
}

module.exports = {
  getRegister,
  postRegister,
  getLogin,
  postLogin,
  regAuditing,
  Logout,
};
