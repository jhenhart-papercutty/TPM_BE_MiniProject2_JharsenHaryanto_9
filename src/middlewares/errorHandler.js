export const ErrorHandler = (err, req, res, next) => {
    // Error bawaan Prisma ORM
    if (err.code === "P2025") {
        return res.status(404).json({
            success: false,
            message: "Record not found in database.",
        });
    }
    if (err.code === "P2002") {
        return res.status(400).json({
            success: false,
            message: "Duplicate value: record already exists.",
        });
    }
    if (err.code === "P2003") {
        return res.status(400).json({
            success: false,
            message: "Invalid relation reference (typeId not found).",
        });
    }

    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    return res.status(statusCode).json({
        success: false,
        message,
    });
};