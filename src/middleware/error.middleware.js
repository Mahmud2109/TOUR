const { ZodError } = require("zod")

const errorMiddleware = (err, req, res, next) => {
    if (err instanceof ZodError) {
        return res.status(400).json({
            success: false,
            type: "ValidationError",
            errors: err.flatten(),
        })
    }

    if (err.statusCode) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
        })
    }

    if (err.code?.startsWith?.("P")) {
        return res.status(400).json({
            success: false,
            type: "PrismaError",
            message: err.message,
        })
    }

    console.error(err)

    return res.status(500).json({
        success: false,
        message: "Internal Server Error",
    })
}

module.exports = { errorMiddleware }