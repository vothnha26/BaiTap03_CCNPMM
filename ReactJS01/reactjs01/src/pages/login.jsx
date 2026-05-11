import React, { useContext } from 'react';
import { Button, Form, Input, Row, Col, notification, Card, Typography } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { loginApi } from '../util/api';
import { AuthContext } from '../components/context/auth.context';

const { Title } = Typography;

const LoginPage = () => {
    const navigate = useNavigate();
    const { setAuth } = useContext(AuthContext);

    const onFinish = async (values) => {
        const { email, password } = values;
        const res = await loginApi(email, password);
        if (res && res.EC === 0) {
            localStorage.setItem("access_token", res.access_token);
            setAuth({
                isAuthenticated: true,
                user: {
                    email: res.user.email,
                    name: res.user.name,
                    role: res.user.role
                }
            });
            notification.success({
                message: "Đăng nhập thành công",
                description: `Chào mừng ${res.user.name}`
            });
            navigate("/");
        } else {
            notification.error({
                message: "Đăng nhập thất bại",
                description: res?.EM || "Email hoặc mật khẩu không đúng"
            });
        }
    };

    return (
        <div style={{ padding: 50 }}>
            <Row justify="center">
                <Col xs={24} md={12} lg={8}>
                    <Card>
                        <Title level={2} style={{ textAlign: 'center' }}>Đăng nhập</Title>
                        <Form
                            layout="vertical"
                            onFinish={onFinish}
                        >
                            <Form.Item
                                label="Email"
                                name="email"
                                rules={[{ required: true, type: 'email', message: 'Vui lòng nhập email!' }]}
                            >
                                <Input />
                            </Form.Item>

                            <Form.Item
                                label="Mật khẩu"
                                name="password"
                                rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
                            >
                                <Input.Password />
                            </Form.Item>

                            <Form.Item>
                                <Button type="primary" htmlType="submit" block>
                                    Đăng nhập
                                </Button>
                            </Form.Item>
                        </Form>
                        <div style={{ textAlign: 'center' }}>
                            Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
                        </div>
                        <div style={{ textAlign: 'center', marginTop: 10 }}>
                            <Link to="/forgot-password">Quên mật khẩu?</Link>
                        </div>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default LoginPage;
