const jwt = require("jsonwebtoken");
const { config } = require("../config/config");
exports.roleAccessMiddleware = function (roles) {
  return async function (req, res, next) {
    try {
      const header = req.headers["authorization"];

      if (!header) {
        return res.status(401).json({ message: "token mavjut emas" });
      }

      const token = header.split(" ")[1];

      if (!token) {
        return res.status(401).json({ message: "token mavjut emas" });
      }

      const { role } = jwt.verify(token, config.JWT_KEY);

      if (!roles.includes(role)) {
        return res.status(403).json({ message: "sizga ruxsat yo'q" });
      }

      next();
    } catch (error) {
      console.log(error);

      if (error.message) {
        return res.status(400).send({
          error: error.message,
        });
      }

      return res.status(500).send("Serverda xatolik!");
    }
  };
};
