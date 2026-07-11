const { Router } = require("express");
const aiController = require("./ai.controller");

const aiRouter = Router();

aiRouter.post("/ai/chat", aiController.chat);

module.exports = aiRouter;
