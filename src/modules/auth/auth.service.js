const { HashService } = require("../../helper/hash.service");
const { AppError } = require("../../utils/app-error");
const { jwtUtil } = require("../../utils/jwt");
const authRepo = require("./auth.repo");

class authService {
  async login(body) {
    const user = await authRepo.findByEmail(body.email);
    if (!user) {
      throw new AppError("Неверный email или пароль", 400);
    }

    const checkPassword = await HashService.compare(
      body.password,
      user.password,
    );

    if (!checkPassword) {
      throw new AppError("Неверный email или пароль", 400);
    }

    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    return jwtUtil.generate(payload);
  }
}

module.exports = new authService();
