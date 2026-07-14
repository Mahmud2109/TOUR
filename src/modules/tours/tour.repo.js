const { prisma } = require("../../db/db");

class TourRepo {
  async create(data) {
    return await prisma.tour.create({ data });
  }
  async findMany() {
    return await prisma.tour.findMany({ orderBy: { createdAT: 'desc' } });
  }
  async findOne(id) {
    return await prisma.tour.findUnique({ where: { id } });
  }
  async update(id, data) {
    return await prisma.tour.update({ where: { id }, data });
  }
  async deleteOne(id) {
    return await prisma.tour.delete({ where: { id } });
  }
}

module.exports = new TourRepo();
