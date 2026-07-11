const { prisma } = require("../../db/db");

class adminRepo {
  async create(data) {
    return await prisma.admin.create({ data });
  }
  async findMany() {
    return await prisma.admin.findMany({ omit: { password: true } });
  }
  async findOne(id) {
    return await prisma.admin.findUnique({ where: { id } });
  }
  async findEmail(email){
    return await prisma.admin.findUnique({where: {email}})
  }
  async update(id, data) {
    return await prisma.admin.update({ where: { id }, data });
  }
  async delete(id) {
    return await prisma.admin.delete({where:  {id} });
  }
}

module.exports = new adminRepo()
