const { HashService } = require("../../helper/hash.service");
const { AppError } = require("../../utils/app-error");
const adminRepo = require("./admin.repo");

class adminService {
  async create(body) {
    const checkEmail = await adminRepo.findEmail(body.email);
    if (checkEmail) throw new AppError("Email mavjud", 400);
    const hashPassword = await HashService.hash(body.password);
    const data = { ...body, password: hashPassword };
    return await adminRepo.create(data);
  }

  async getAll() {
    const admin = await adminRepo.findMany();
    if (!admin.length) throw new AppError("Adminlar topilmadi", 404);
    return admin;
  }

  async getOne(id) {
    const admin = await adminRepo.findOne(id);
    if (!admin) throw new AppError("Admin topilmadi", 404);
    return admin;
  }

  async update(id, body) {
    await this.getOne(id);
    if (body.password) {
      body.password = await HashService.hash(body.password);
    }
    return await adminRepo.update(id, body);
  }

  async delete(id) {
    await this.getOne(id);
    return await adminRepo.delete(id);
  }
}

module.exports = new adminService();