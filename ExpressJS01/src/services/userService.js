const userRepository = require("../repositories/userRepository");
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const saltRounds = 10;

class UserService {
    async createUserService(name, email, password) {
        try {
            const user = await userRepository.findByEmail(email);
            if (user) {
                return { EC: 1, EM: "Email đã tồn tại", data: null };
            }

            const hashPassword = await bcrypt.hash(password, saltRounds);
            const result = await userRepository.create({
                name,
                email,
                password: hashPassword,
                role: "User"
            });

            return { EC: 0, EM: "Tạo user thành công", data: result };
        } catch (error) {
            console.error(error);
            return { EC: -1, EM: "Lỗi hệ thống", data: null };
        }
    }

    async loginService(email, password) {
        try {
            const user = await userRepository.findByEmail(email);
            if (!user) {
                return { EC: 2, EM: "Email/Password không hợp lệ" };
            }

            const isMatchPassword = await bcrypt.compare(password, user.password);
            if (!isMatchPassword) {
                return { EC: 2, EM: "Email/Password không hợp lệ" };
            }

            const payload = {
                email: user.email,
                name: user.name,
                role: user.role
            };

            const access_token = jwt.sign(
                payload,
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRE }
            );

            return {
                EC: 0,
                EM: "Đăng nhập thành công",
                access_token,
                user: {
                    email: user.email,
                    name: user.name,
                    role: user.role
                }
            };
        } catch (error) {
            console.error(error);
            return { EC: -1, EM: "Lỗi hệ thống" };
        }
    }

    async getUserService() {
        try {
            return await userRepository.findAll();
        } catch (error) {
            console.error(error);
            return null;
        }
    }
}

module.exports = new UserService();
