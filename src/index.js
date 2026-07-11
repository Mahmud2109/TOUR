require('dotenv').config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const appRouter = require('./modules/router/router');
const { env } = require('./config/config');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

appRouter(app);

const port = env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server running on port http://localhost:${port}`);
});