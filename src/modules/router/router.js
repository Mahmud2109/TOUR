const authRouter = require("../auth/auth.route");
const tourRouter = require("../tours/tour.route");
const bookingRouter = require("../booking/booking.route");
const uploadRouter = require("../upload/upload.route");
const destinationRouter = require("../Destination/destination.route");
const adminRouter = require("../admin/admin.route");
const consultationRouter = require("../consultation/consultation.route");
const aiRouter = require("../ai/ai.route");
const { authMiddleware } = require("../../middleware/jwt.middleware");

const appRouter = (app) => {
  // Auth
  app.use("/api", authRouter);

  // Public — сайт читает без токена
  app.use("/api", tourRouter);
  app.use("/api", destinationRouter);

  // Бронирование и консультация с сайта — тоже публичные POST
  app.use("/api", bookingRouter);
  app.use("/api", consultationRouter);

  // Protected — только для admin-панели
  app.use("/api", authMiddleware, uploadRouter);
  app.use("/api", authMiddleware, adminRouter);
  app.use("/api", authMiddleware, aiRouter);
};

module.exports = appRouter;
