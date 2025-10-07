const express = require("express");
const { check, validationResult } = require("express-validator");

const repo = require("../../repositories/users");
const signupTemplate = require("../../views/admin/auth/signup");
const signinTemplate = require("../../views/admin/auth/signin");
const {
  requireEmail,
  requirePassword,
  requireConfirmation,
  requireEmailExist,
  requirePasswordForUser,
} = require("./validator");
const { errorHandler } = require("./middlewares");

const router = express.Router();

router.get("/signup", (req, res) => {
  res.send(signupTemplate({ req }));
});

router.post(
  "/signup",
  [requireEmail, requirePassword, requireConfirmation],
  errorHandler(signupTemplate),
  async (req, res) => {
    const { email, password } = req.body;

    // create a user in our user repo to represent this person
    const user = await repo.create({ email, password });
    // store the id of that user inside the users cookie
    req.session.userID = user.id;

    res.redirect("/admin/products");
  }
);

router.get("/signout", (req, res) => {
  req.session.userID = null;
  res.send("You had signed out");
});

router.get("/signin", (req, res) => {
  res.send(signinTemplate({}));
});

router.post(
  "/signin",
  [requireEmailExist, requirePasswordForUser],
  errorHandler(signinTemplate),
  async (req, res) => {
    const { email } = req.body;

    const user = await repo.getOneBy({ email });

    req.session.userID = user.id;

    res.redirect("/admin/products");
  }
);

module.exports = router;
