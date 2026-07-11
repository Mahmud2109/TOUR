const { AppError } = require("../../utils/app-error");
const destinationRepo = require("./destination.repo");

class destinationService {
  async create(body, id) {
    const data = { ...body };
    return await destinationRepo.create(data);
  }
  async getAll() {
    const destination = await destinationRepo.findMany();
    if (!destination) {
      throw new AppError("destination topilmadi", 404);
    }
    return destination;
  }
  async getOne(id) {
    const destination = await destinationRepo.findOne(id);
    if (!destination) {
      throw new AppError("destination topilmadi");
    }
    return destination;
  }
  async update(id, body) {
    const destination = await destinationRepo.update();
  }
  async delete(id) {
    return await destinationRepo.delete();
    if (!destination) {
      throw new AppError("destination topilmadi");
    }
  }
}
module.exports = new destinationService();
