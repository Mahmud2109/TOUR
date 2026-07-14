const tourRepo = require("./tour.repo");
const { AppError } = require("../../utils/app-error");

class TourService {
  async create(body) {
    return await tourRepo.create(body);
  }

  async getAll() {
    const tours = await tourRepo.findMany();
    return tours;
  }

  async getOne(id) {
    const tour = await tourRepo.findOne(id);
    if (!tour) throw new AppError("tour topilmadi", 404);
    return tour;
  }

  async update(id, body) {
    await this.getOne(id);
    return await tourRepo.update(id, body);
  }

  async deleteOne(id) {
    await this.getOne(id);
    return await tourRepo.deleteOne(id);
  }
}

module.exports = new TourService();
