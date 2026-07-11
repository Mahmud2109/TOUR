const { Router } = require("express");
const tourController = require("./tour.controller");

const tourRouter = Router();

tourRouter.post("/tours", tourController.create);
tourRouter.get("/tours", tourController.getAll);
tourRouter.get("/tours/:id", tourController.getOne);
tourRouter.put("/tours/:id", tourController.update);
tourRouter.delete("/tours/:id", tourController.deleteOne);

module.exports = tourRouter;