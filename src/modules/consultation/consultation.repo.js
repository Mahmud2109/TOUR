const { prisma } = require("../../db/db");

class ConsultationRepo {
  async findMany() {
    return await prisma.consultation.findMany({ orderBy: { createdAT: 'desc' } });
  }
  async findOne(id) {
    return await prisma.consultation.findUnique({ where: { id } });
  }
  async delete(id) {
    return await prisma.consultation.delete({ where: { id } });
  }
}

module.exports = new ConsultationRepo();