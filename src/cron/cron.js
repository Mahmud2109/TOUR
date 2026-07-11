const cron = require("cron");
const fs = require("fs/promises");
const path = require("path");

const TMP_DIR = path.join(process.cwd(), "src/tmp");

// kechki 12:00 da ishlaydi
cron.schedule("0 0 * * *", async () => {
  console.log("TMP tozalashn boshladi...");

  try {
    const files = await fs.readdir(TMP_DIR);
    const now = Date.now();

    for (const file of files) {
      const filePath = path.join(TMP_DIR, file);

      try {
        const stat = await fs.stat(filePath);

        const diff = now - stat.mtimeMs;

        if (diff > 60 * 60 * 1000) {
          await fs.unlink(filePath);
          console.log("O'chirildi", false);
        }
      } catch (err) {
        console.log("Faylni tekshirishda xatolik:", file);
      }
    }
    console.log("TMP tozalandi");
    
  } catch (err) {
    console.log("TMP papkani o'qishda xatolik:", err);
    
  }
});
