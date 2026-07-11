const consultationService = require("./consultation.service");

class ConsultationController {
  async getAll(req, res) {
    try {
      const consultations = await consultationService.getAll();
      return res.status(200).json({ success: true, consultations });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
  async getOne(req, res) {
    try {
      const consultation = await consultationService.getOne(req.params.id);
      return res.status(200).json({ success: true, consultation });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
  async delete(req, res) {
    try {
      await consultationService.delete(req.params.id);
      return res.status(200).json({ success: true, message: "O'chirildi" });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
}

module.exports = new ConsultationController();