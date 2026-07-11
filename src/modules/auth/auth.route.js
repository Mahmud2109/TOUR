const router = require("express").Router();
const { validate } = require("../../middleware/zod.middleware");
const authController = require("./auth.controller");
const { loginSchema } = require("./auth.validate");

router
.post("/login", validate(loginSchema), authController.login)

module.exports = router