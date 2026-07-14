const jwt = require("jsonwebtoken")
const { env } = require("../config/config")

const jwtUtil = {
    generate(payload) {
        return jwt.sign(payload, env.JWT_KEY, { expiresIn: "30d" })
    },

    verify(token) {
        return jwt.verify(token, env.JWT_KEY)
    }
}

module.exports = { jwtUtil }