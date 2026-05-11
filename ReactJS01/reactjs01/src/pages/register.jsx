import React from 'react';
import { Button, Form, Input, Row, Col, notification, Card, Typography } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { createUserApi } from '../util/api';

const { Title } = Typography;

const RegisterPage = () => {
    const navigate = useNavigate();

    const onFinish = async (values) => {
        const { name, email, password } = values;
        const res = await createUserApi(name, email, password);
        if (res && res.EC === 0) {
            notification.success({
                message: "Đăng ký thành công",
                description: "Bạn có thể đăng nhập ngay bây giờ"
            });
            navigate("/login");
        } else {
            notification.error({
                message: "Đăng ký thất bại",
                description: res?.EM || "Đã có lỗi xảy ra"
            });
        }
    };

    return (
        <div style={{ padding: 50 }}>
            <Row justify="center">
                <Col xs={24} md={12} lg={8}>
                    <Card>
                        <Title level={2} style={{ textAlign: 'center' }}>Đăng ký tài khoản</Title>
                        <Form
                            layout="vertical"
                            onFinish={onFinish}
                        >
                            <Form.Item
                                label="Tên người dùng"
                                name="name"
                                rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}
                            >
                                <Input />
                            </Form.Item>

                            <Form.Item
                                label="Email"
                                name="email"
                                rules={[{ required: true, type: 'email', message: 'Vui lòng nhập email hợp lệ!' }]}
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
                                    Đăng ký
                                </Button>
                            </Form.Item>
                        </Form>
                        <div style={{ textAlign: 'center' }}>
                            Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
                        </div>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default RegisterPage;
