const tourRepo = require("./tour.repo");
const { AppError } = require("../../utils/app-error");

class tourService {
  async create(body, id) {
    try {
      const data = {
        ...body,
      };
      return await tourRepo.create(data);
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "serverda ichki hatolik" });
    }
  }
  async getAll(id) {
    try {
      const tour = await tourRepo.findMany(id);
      if (!tour) {
        throw new AppError("tour topilmadi", 404);
      }
      return tour;
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "serverda ichki hatolik" });
    }
  }

  async getOne(id) {
    try {
      const tour = await tourRepo.findOne(id);
      if (!tour) {
        throw new AppError("tour topilmadi", 404);
      }
      return tour;
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "serverda ichki hatolik" });
    }
  }

  async update(id, body) {
    try {
      const tour = await tourRepo.update(id);
      if (!tour) {
        throw new AppError("tour topilmadi", 404);
      }
      return tour;
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "serverda ichki hatolik" });
    }
  }
  async deleteOne(id) {
    const tour = tourRepo.deleteOne(id);
    if (!tour) {
      throw new AppError("tour topilmadi", 404);
    }
  }
}

module.exports = { create, getAll, getOne, update, deleteOne };