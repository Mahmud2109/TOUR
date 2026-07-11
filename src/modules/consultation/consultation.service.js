const { AppError } = require("../../utils/app-error");
const consultationRepo = require("./consultation.repo");

class ConsultationService {
  async getAll() {
    return await consultationRepo.findMany();
  }
  async getOne(id) {
    const consultation = await consultationRepo.findOne(id);
    if (!consultation) throw new AppError("Consultation topilmadi", 404);
    return consultation;
  }
  async delete(id) {
    await this.getOne(id);
    return await consultationRepo.delete(id);
  }
}

module.exports = new ConsultationService();