const authRouter = require("../auth/auth.route");
const tourRouter = require("../tours/tour.route");
const bookingRouter = require("../booking/booking.route");
const uploadRouter = require("../upload/upload.route");
const destinationRouter = require("../Destination/destination.route");
const adminRouter = require("../admin/admin.route");
const consultationRouter = require("../consultation/consultation.route");
const { authMiddleware } = require("../../middleware/jwt.middleware");

const appRouter = (app) => {
  // Публичные (без токена)
  app.use("/api", authRouter);
  app.use("/api", tourRouter);
  app.use("/api", destinationRouter);
  app.use("/api", consultationRouter);
  app.use("/api", adminRouter);

  // Защищённые (нужен токен)
  app.use("/api", authMiddleware, bookingRouter);
  app.use("/api", authMiddleware, uploadRouter);
};

module.exports = appRouter;
