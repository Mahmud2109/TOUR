require('dotenv/config')


exports.env = {
    PORT: process.env.PORT,
    DATABASE_URL: process.env.DATABASE_URL,
    JWT_KEY: process.env.JWT_KEY,
    BASE_URL: process.env.BASE_URL
}