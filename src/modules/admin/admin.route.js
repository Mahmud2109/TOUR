const { validate } = require("../../middleware/zod.middleware");
const adminController = require("./admin.controller");
const { authMiddleware } = require("../../middleware/jwt.middleware");
const { roleAccessMiddleware } = require("../../middleware/role.middleware");

const router = require("express").Router();

router
  .post("/admins", authMiddleware, roleAccessMiddleware(['admin']), adminController.createController)
  .get("/admins", adminController.getAllController)
  .get("/admins/:id", adminController.getOneController)
  .put("/admins/:id", authMiddleware, roleAccessMiddleware(['admin']), adminController.updateController)
  .delete("/admins/:id", authMiddleware, roleAccessMiddleware(['admin']), adminController.deleteController);

module.exports = router;
