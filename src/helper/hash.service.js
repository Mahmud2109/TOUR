const bcrypt = require("bcrypt")

const HashService = {
    async hash(password) {
        return await bcrypt.hash(password, 10)
    },

    async compare(password, hashpassword) {
        return await bcrypt.compare(password, hashpassword)
    }
}

module.exports = { HashService }