const { PrismaPg } = require("@prisma/adapter-pg")
const { PrismaClient } = require("../../prisma/generated/client")
const { env } = require("../config/config")

const adapter = new PrismaPg({
    connectionString: env.DATABASE_URL
})

const prisma = new PrismaClient({ adapter })

async function connectDB() {
    try {
        await prisma.$connect()
        console.log("Database connected")
    } catch (error) {
        console.log("Database connection failed:", error)
        process.exit(1)
    }
}

connectDB()

module.exports = { prisma }