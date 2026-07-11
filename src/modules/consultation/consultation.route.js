const { Router } = require("express");
const { prisma } = require("../../db/db");

const consultationRouter = Router();

// Public: создать консультацию (с сайта)
consultationRouter.post("/consultations", async (req, res) => {
  try {
    const { name, phone, email } = req.body;
    if (!name || !phone || !email) {
      return res.status(400).json({ message: "Barcha maydonlarni to'ldiring" });
    }
    const consultation = await prisma.consultation.create({ data: { name, phone, email } });
    return res.status(201).json({ success: true, consultation });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

// Protected: get all (admin panel)
consultationRouter.get("/consultations", async (req, res) => {
  try {
    const consultations = await prisma.consultation.findMany({ orderBy: { createdAT: 'desc' } });
    return res.json({ success: true, consultations });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

// Protected: get one
consultationRouter.get("/consultations/:id", async (req, res) => {
  try {
    const consultation = await prisma.consultation.findUnique({ where: { id: req.params.id } });
    if (!consultation) return res.status(404).json({ message: "Topilmadi" });
    return res.json({ success: true, consultation });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

// Protected: delete
consultationRouter.delete("/consultations/:id", async (req, res) => {
  try {
    await prisma.consultation.delete({ where: { id: req.params.id } });
    return res.json({ success: true, message: "O'chirildi" });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

module.exports = consultationRouter;
