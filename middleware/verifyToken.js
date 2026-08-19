import jwt from "jsonwebtoken";

export default async function verifyToken(req, res, next) {

    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        res.status(401).json({
            message: "No Token provide "
        });
    }

    const token = authHeader.split(" ")[1];
    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decode.id;
        next();
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}