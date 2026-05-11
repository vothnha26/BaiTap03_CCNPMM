const userService = require("../services/userService");

const createUser = async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ EC: -2, EM: "Thiếu thông tin đăng ký" });
    }
    const result = await userService.createUserService(name, email, password);
    return res.status(200).json(result);
}

const handleLogin = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ EC: -2, EM: "Thiếu thông tin đăng nhập" });
    }
    const result = await userService.loginService(email, password);
    return res.status(200).json(result);
}

const getUser = async (req, res) => {
    const data = await userService.getUserService();
    return res.status(200).json(data);
}

const getAccount = async (req, res) => {
    return res.status(200).json(req.user);
}

module.exports = {
    createUser, handleLogin, getUser, getAccount
}
