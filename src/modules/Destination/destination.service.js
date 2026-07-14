const { AppError } = require("../../utils/app-error");
const destinationRepo = require("./destination.repo");

class destinationService {
  async create(body) {
    return await destinationRepo.create(body);
  }
  async getAll() {
    const destination = await destinationRepo.findMany();
    if (!destination) throw new AppError("destination topilmadi", 404);
    return destination;
  }
  async getOne(id) {
    const destination = await destinationRepo.findOne(id);
    if (!destination) throw new AppError("destination topilmadi", 404);
    return destination;
  }
  async update(id, body) {
    await this.getOne(id);
    return await destinationRepo.update(id, body);
  }
  async delete(id) {
    await this.getOne(id);
    return await destinationRepo.delete(id);
  }
}

module.exports = new destinationService();
