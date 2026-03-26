const axios = require("axios");
const searchHistoryModel = require("../db/models/searchHistory.model");
const { regAuditing } = require("./auth.controller");

async function searchGithubProfile(req, res) {
  try {
    const { username } = req.body;

    if (!username) {
      return res.render("errorPage", {
        message: "GitHub Username Required",
      });
    }

    const cleanUsername = username.trim();

    let profile;

    // First direct username search
    try {
      const profileResponse = await axios.get(
        `https://api.github.com/users/${cleanUsername}`
      );
      profile = profileResponse.data;

    } catch {
      // Full name search fallback
      const searchResponse = await axios.get(
        `https://api.github.com/search/users?q=${cleanUsername}`
      );

      if (searchResponse.data.items.length === 0) {
        return res.render("errorPage", {
          message: "GitHub User Not Found",
        });
      }

      const foundUsername = searchResponse.data.items[0].login;

      const profileResponse = await axios.get(
        `https://api.github.com/users/${foundUsername}`
      );

      profile = profileResponse.data;
    }

    // Repositories fetch
    const repoResponse = await axios.get(
      `https://api.github.com/users/${profile.login}/repos`
    );

    const repos = repoResponse.data;

    // Duplicate history check
    const existingHistory = await searchHistoryModel.findOne({
      userId: req.user._id,
      githubUsername: profile.login,
      isDeleted: false,
    });

    if (!existingHistory) {
      await searchHistoryModel.create({
        userId: req.user._id,
        githubUsername: profile.login,
        profileName: profile.name || profile.login,
        followers: profile.followers,
        following: profile.following,
        profileUrl: profile.html_url,
        repos: profile.public_repos,
        avatar: profile.avatar_url,
      });
    }
 const istory = await searchHistoryModel.findOne({
      userId: req.user._id,
      githubUsername: profile.login,
    });
    await regAuditing(req, `GitHub Profile Searched - ${profile.login}`);

    res.render("githubResult", {
      user: req.user,
      profile,
id:istory._id,
      repos,
    });

  } catch (err) {
    console.log(err.response?.data || err.message);

    await regAuditing(req, "GitHub Search Failed");

    res.render("errorPage", {
      message: "GitHub User Not Found",
    });
  }
}

module.exports = {
  searchGithubProfile,
};