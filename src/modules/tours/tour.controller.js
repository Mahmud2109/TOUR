const tourRepo = require("./tour.repo");

class TourController {
  async create(req, res) {
    try {
      const tour = await tourRepo.create(req.body);
      return res.status(201).json({ message: "Tour yaratildi", tour });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Serverda xatolik" });
    }
  }
  async getAll(req, res) {
    try {
      const tours = await tourRepo.findMany();
      return res.status(200).json({ tours });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Serverda xatolik" });
    }
  }
  async getOne(req, res) {
    try {
      const tour = await tourRepo.findOne(req.params.id);
      return res.status(200).json({ tour });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Serverda xatolik" });
    }
  }
  async update(req, res) {
    try {
      const tour = await tourRepo.update(req.params.id, req.body);
      return res.status(200).json({ message: "Tour yangilandi", tour });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Serverda xatolik" });
    }
  }
  async deleteOne(req, res) {
    try {
      await tourRepo.deleteOne(req.params.id);
      return res.status(200).json({ message: "Tour ochirildi" });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Serverda xatolik" });
    }
  }
}

module.exports = new TourController();