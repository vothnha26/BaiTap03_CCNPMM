# Dự Án FullStack: ExpressJS – ReactJS – MongoDB

**Môn học:** Công Nghệ Phần Mềm Mới
**Giảng viên:** ThS. Nguyễn Hữu Trung
**Tác giả:** Võ Thanh Nhã

---

## 📘 Giới thiệu

Dự án này là một ứng dụng FullStack cơ bản triển khai hệ thống xác thực người dùng (Authentication) sử dụng **JSON Web Token (JWT)**. Dự án tuân thủ nguyên tắc **SOLID** và các **Design Patterns** để đảm bảo tính mở rộng và dễ bảo trì.

---

## 🏗 Cấu trúc và Giải thích Code chi tiết

### 1. BackEnd (Kiến trúc phân lớp)

#### 📂 Repository Layer (`src/repositories/userRepository.js`)

Lớp này chịu trách nhiệm duy nhất là tương tác với Database.

- **Tại sao dùng?** Nếu sau này đổi từ MongoDB sang MySQL, bạn chỉ cần sửa file này mà không làm ảnh hưởng đến logic ở các lớp trên.

```javascript
const User = require("../models/user");

class UserRepository {
  async findByEmail(email) {
    return await User.findOne({ email }); // Tìm user theo email
  }
  async create(userData) {
    return await User.create(userData); // Lưu user mới vào DB
  }
}
module.exports = new UserRepository();
```

#### 📂 Service Layer (`src/services/userService.js`)

Đây là nơi chứa "trái tim" của ứng dụng (Business Logic).

- **Xử lý:** Kiểm tra email đã tồn tại chưa, băm mật khẩu bằng `bcrypt`, tạo `access_token` bằng `jsonwebtoken`.

```javascript
const userRepository = require("../repositories/userRepository");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

class UserService {
  async createUserService(name, email, password) {
    const user = await userRepository.findByEmail(email);
    if (user) return { EC: 1, EM: "Email đã tồn tại" }; // Logic kiểm tra

    const hashPassword = await bcrypt.hash(password, 10); // Băm mật khẩu
    let result = await userRepository.create({
      name,
      email,
      password: hashPassword,
    });
    return { EC: 0, data: result };
  }
}
```

#### 📂 Middleware Layer (`src/middleware/auth.js`)

Đóng vai trò "người gác cổng". Mọi request muốn lấy dữ liệu nhạy cảm đều phải đi qua đây.

```javascript
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]; // Lấy Bearer Token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Gắn thông tin user vào request để dùng ở Controller
    next(); // Cho phép đi tiếp
  } catch (error) {
    return res.status(401).json({ message: "Token không hợp lệ" });
  }
};
```

---

### 2. FrontEnd (Tích hợp API)

#### 📂 Axios Interceptor (`src/util/axios.customize.js`)

Tự động đính kèm Token vào mọi yêu cầu gửi lên Server mà không cần viết code lặp lại ở từng trang.

```javascript
instance.interceptors.request.use(function (config) {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`; // Gắn token vào Header
  }
  return config;
});
```

---

## 🔑 Các khái niệm quan trọng cần ghi nhớ (Tác giả: Võ Thanh Nhã)

### 1. Luồng dữ liệu (Data Flow)

1. **React Component** (User nhập liệu)
2. -> **Axios** (Gửi request kèm Token)
3. -> **Express Route** (Định tuyến)
4. -> **Middleware** (Xác thực Token)
5. -> **Controller** (Tiếp nhận request)
6. -> **Service** (Xử lý logic/Bcrypt/JWT)
7. -> **Repository** (Truy xuất MongoDB Atlas)

### 2. Bảo mật mật khẩu

- **Bcrypt**: Sử dụng cơ chế băm 1 chiều. Không có cách nào để xem lại mật khẩu gốc từ chuỗi đã băm. Điều này bảo vệ người dùng ngay cả khi Database bị lộ.

### 3. MongoDB Atlas (Lưu ý lỗi)

- **Whitelisting IP**: Luôn nhớ kiểm tra xem IP mạng hiện tại đã được thêm vào Atlas chưa nếu gặp lỗi `ECONNREFUSED`.
- **Special Characters**: Mật khẩu chứa `@` phải được encode thành `%40` trong biến môi trường `.env`.

---

## 🚀 Hướng dẫn khởi chạy

1. **Backend**: `cd ExpressJS01` -> `npm install` -> `npm start`.
2. **Frontend**: `cd ReactJS01/reactjs01` -> `npm install` -> `npm run dev`.

---
