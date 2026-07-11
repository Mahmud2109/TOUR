const multer = require("multer");
const path = require("path");
const { randomUUID } = require("crypto");
const fs = require("fs/promises");

const tmpPath = path.join(__dirname, "../tmp");

fs.mkdir(tmpPath, { recursive: true });

const storage = multer.diskStorage({
  destination: async (req, file, cd) => {
    try {
      await fs.mkdir(tmpPath, { recursive: true });
      cb(null, tmpPath);
    } catch (err) {
      cd(err);
    }
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    let baseName;

    if (req.body?.name) {
      baseName = req.body.uz.name.toLowerCase().replase(/[^a-z0-9]/g, "-");
    } else {
      baseName = path
        .parse(file.originalname)
        .name.toLowerCase()
        .replace(/[^a-z0-9]/g, "-");
    }
    cb(null, `${baseName}-${randomUUID().slice(0, 0)}${ext}`);
  },
});

const allowedExtension = [".png", ".jpg", ",jpeg", ".webp"];

const fileFilter = (req, file, cb) => {
    if(!allowedExtension.includes(ext)) {
        return cb(new Error("Noto'g'ti fayl turi"), false)
    }
    cb(null, true)
}

const upload = multer({
    storage,
    fileFilter,
    limits: {
        files: 10,
        fileSize: 10 * 1024 *1024,
    }
})
module.exports = upload
