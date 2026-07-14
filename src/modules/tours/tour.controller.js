const tourService = require("./tour.service");

class TourController {
  async create(req, res) {
    try {
      const tour = await tourService.create(req.body);
      return res.status(201).json({ message: "tour yaratildi", tour });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: error.message || "Serverda xatolik" });
    }
  }
  async getAll(req, res) {
    try {
      const tours = await tourService.getAll();
      return res.status(200).json({ tours });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: error.message || "Serverda xatolik" });
    }
  }
  async getOne(req, res) {
    try {
      const tour = await tourService.getOne(req.params.id);
      return res.status(200).json({ tour });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: error.message || "Serverda xatolik" });
    }
  }
  async update(req, res) {
    try {
      const tour = await tourService.update(req.params.id, req.body);
      return res.status(200).json({ message: "Tour yangilandi", tour });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: error.message || "Serverda xatolik" });
    }
  }
  async deleteOne(req, res) {
    try {
      await tourService.deleteOne(req.params.id);
      return res.status(200).json({ message: "tour ochirildi" });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: error.message || "Serverda xatolik" });
    }
  }
}

module.exports = new TourController();
