const { Router } = require("express");
const { PrismaClient } = require("../../db/db");
const { prisma } = require("../../db/db");

const bookingRouter = Router();

bookingRouter.get("/bookings", async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({ orderBy: { createdAT: 'desc' } });
    return res.json({ bookings });
  } catch (e) {
    return res.status(500).json({ message: "Xatolik" });
  }
});

bookingRouter.post("/bookings", async (req, res) => {
  try {
    const booking = await prisma.booking.create({ data: req.body });
    return res.status(201).json({ booking });
  } catch (e) {
    return res.status(500).json({ message: "Xatolik" });
  }
});

bookingRouter.delete("/bookings/:id", async (req, res) => {
  try {
    await prisma.booking.delete({ where: { id: req.params.id } });
    return res.json({ message: "O'chirildi" });
  } catch (e) {
    return res.status(500).json({ message: "Xatolik" });
  }
});

module.exports = bookingRouter;
