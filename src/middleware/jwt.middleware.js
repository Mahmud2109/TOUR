const { jwtUtil } = require("../utils/jwt")
const jwt = require("jsonwebtoken")

const authMiddleware = (req, res, next) => {
    try {
        const header = req.headers.authorization

        if (!header) {
            return res.status(401).json({ message: "Token required" })
        }

        const token = header.split(" ")[1]

        if (!token) {
            return res.status(401).json({ message: "Invalid token format" })
        }

        const decoded = jwtUtil.verify(token)

        req.user = decoded

        next()
    } catch (err) {
        if (err instanceof jwt.TokenExpiredError) {
            return res.status(401).json({ message: "Token expired" })
        }
        if (err instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({ message: "Invalid token" })
        }

        return res.status(500).json({ message: "Internal server error" })
    }
}

module.exports = { authMiddleware }