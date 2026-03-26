const jwt = require("jsonwebtoken");
const userModel = require("../db/models/user.model");

async function verifyToken(req, res, next) {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.redirect("/auth/logout?msg=No_Token");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded.id);

    if (!user) {
      return res.redirect("/auth/logout?msg=User_Not_Found");
    }

    req.user = user;
    next();

  } catch (err) {
    console.log("Verify Token Error:", err.message);
    return res.redirect("/auth/logout?msg=Invalid_Token");
  }
}

function verifyAdmin(req, res, next) {
  try {
    if (req.user?.role === "admin") {
      return next();
    }

    return res.redirect("/auth/logout?msg=Not_Authorized");

  } catch (err) {
    console.log("Verify Admin Error:", err.message);
    return res.redirect("/auth/logout?msg=Not_Authorized");
  }
}

function verifyUser(req, res, next) {
  try {
    if (req.user?.role === "user") {
      return next();
    }

    return res.redirect("/auth/logout?msg=Not_Authorized");

  } catch (err) {
    console.log("Verify User Error:", err.message);
    return res.redirect("/auth/logout?msg=Not_Authorized");
  }
}

module.exports = {
  verifyToken,
  verifyAdmin,
  verifyUser,
};