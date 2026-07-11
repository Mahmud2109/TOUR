const {validate} = require("../../middleware/zod.middleware")
const destinationController = require("./destination.controller")

const router = require("express").Router()

router
.post("/destination",  destinationController.createController)
.get("/destination", destinationController.getAllController)
.get("/destination/:id", destinationController.getOneController)
.put("/destination/:id", destinationController.updateController)
.delete("/destination/:id", destinationController.deleteController)

module.exports = router