const adminService = require("./admin.service");

class adminController {
  async createController(req, res) {
    try {
      const admin = await adminService.create(req.body);
      return res.status(201).json({ success: true, message: "admin yaratildi", admin });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
  async getAllController(req, res) {
    try {
      const admin = await adminService.getAll();
      return res.status(200).json({ success: true, admin });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
  async getOneController(req, res) {
    try {
      const admin = await adminService.getOne(req.params.id);
      return res.status(200).json({ success: true, admin });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
  async updateController(req, res) {
    try {
      const admin = await adminService.update(req.params.id, req.body);
      return res.status(200).json({ success: true, admin });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
  async deleteController(req, res) {
    try {
      await adminService.delete(req.params.id);
      return res.status(200).json({ success: true, message: "admin o'chirildi" });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
}

module.exports = new adminController();