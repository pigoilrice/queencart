const { check } = require("express-validator");
const repo = require("../../repositories/users");

module.exports = {
  requireTitle: check("title")
    .trim()
    .isLength({ min: 5, max: 40 })
    .withMessage("Must be between 5 to 40 characters"),
  requirePrice: check("price")
    .trim()
    .toInt()
    .isInt({ min: 1 })
    .withMessage("Must greater than 1"),
  requireEmail: check("email")
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage("Must be a valid email")
    .custom(async (email) => {
      const existingUser = await repo.getOneBy({ email });
      if (existingUser) {
        throw new Error("email in use");
      }
    }),
  requirePassword: check("password")
    .trim()
    .isLength({ min: 4, max: 15 })
    .withMessage("Must be between 4 and 15 characters"),
  requireConfirmation: check("passwordConfirmation")
    .trim()
    .isLength({ mix: 4, max: 15 })
    .withMessage("Must be between 4 and 15 characters")
    .custom(async (passwordConfirmation, { req }) => {
      if (passwordConfirmation !== req.body.password) {
        throw new Error("password must be same");
      }
    }),
  requireEmailExist: check("email")
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage("enter a valid email")
    .custom(async (email) => {
      const user = await repo.getOneBy({ email });
      if (!user) {
        throw new Error("Email not found!");
      }
    }),
  requirePasswordForUser: check("password")
    .trim()
    .custom(async (password, { req }) => {
      const user = await repo.getOneBy({ email: req.body.email });
      if (!user) {
        throw new Error("Invalid password");
      }

      const validPassword = await repo.comparePassword(user.password, password);

      if (!validPassword) {
        throw new Error("Invalid password");
      }
    }),
};
