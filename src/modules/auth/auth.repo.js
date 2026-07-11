const { prisma } = require("../../db/db");

class authRepo {
  async findByEmail(email) {
    return await prisma.admin.findUnique({ where: { email } });
  }
}

module.exports = new authRepo();
