const authService = require("./auth.service");
const authRepo = require("./auth.repo");

class authController {
  async login(req, res) {
    try {
      const token = await authService.login(req.body);
      const user = await authRepo.findByEmail(req.body.email);
      return res.status(200).json({
        message: "Xush Kelibsiz",
        token,
        user: { firstName: user.firstName, lastName: user.lastName, email: user.email }
      });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  }
}

module.exports = new authController();
