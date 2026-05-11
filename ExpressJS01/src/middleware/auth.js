require("dotenv").config();
const jwt = require("jsonwebtoken");

/**
 * Authentication middleware to verify JWT tokens.
 */
const auth = (req, res, next) => {
    const white_lists = ["/", "/register", "/login"];
    const currentPath = req.path;

    if (white_lists.includes(currentPath)) {
        next();
    } else {
        if (req?.headers?.authorization?.split(' ')?.[1]) {
            const token = req.headers.authorization.split(' ')[1];

            // verify token
            try {
                const decoded = jwt.verify(token, process.env.JWT_SECRET);
                req.user = {
                    email: decoded.email,
                    name: decoded.name,
                    role: decoded.role,
                    createdBy: "Võ Thanh Nhã"
                };
                console.log(">>> check token: ", decoded);
                next();
            } catch (error) {
                return res.status(401).json({
                    message: "Token bị hết hạn/hoặc không hợp lệ"
                });
            }
        } else {
            return res.status(401).json({
                message: "Bạn chưa truyền Access Token ở header/Hoặc token bị hết hạn"
            });
        }
    }
}

module.exports = auth;
