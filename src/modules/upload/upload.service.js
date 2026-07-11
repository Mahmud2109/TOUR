const {env} = require("../config/config")
const fs = require("fs/promises")
const AppError = require("../utils/app-error")
const path = require("path")
const sharp = require("sharp")

class uploadService {
    async upload(file){
        try {
            const fileName = path.basename(fileUrl)
            const oldPath = path.join(process.cwd(), "src", "tmp", fileName)

            const ext = path.extname(fileName).toLowerCase()
            const isImage = [".png", ".jpg", ",jpeg", ".webp"].includes(ext)

            if(isImage){
                const newFileName = fileName.replace(/\.\w+$/, ".webp")
                const newPath = path.join(
                    process.cwd(),
                    "src",
                    "storage",
                    newFileName
                )
                await sharp(oldPath)
                .resize({width: 1200, fit: "inside"})
                .webp({quality: 80})
                .toFile(newPath)
                await fs
                .unlink(oldPath)

                return `${env.BASE_URL}/storage/${newFileName}`
            }

            const newPath = path.join(
                process.cwd(),
                "src",
                "storage",
                fileName,
            )
            await fs.rename(oldPath, newPath)

            return `${env.BASE_URL}/storage/${fileName}`
        } catch (error) {
            throw new AppError("Faylni qayta ishlashda xatolik yuz berdi", 400)
        }
    }
    async delete(imagaUrl) {
        if(!imagaUrl) return ; 
            try {
                const url = new URL(imagaUrl)

                if(!imagaUrl.includes(env.BASE_URL)){
                    return
                }
                const parsePath = url.pathname.replace(/^\/+/, "")
                const filePath = path.join(process.cwd(), "src", parsePath)
                try {
                    await fs.unlink(filePath)
                } catch (err) {
                    if(error.code !== "ENOENT") {
                        console.log("Delete error:", err.message)
                    }
                }
            } catch (error) {
                return
            }
        }
    }
    module.exports = new uploadService()

