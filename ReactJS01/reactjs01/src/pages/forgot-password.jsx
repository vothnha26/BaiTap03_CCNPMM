import React from 'react';
import { Button, Form, Input, Row, Col, notification, Card, Typography, Result } from 'antd';
import { Link } from 'react-router-dom';

const { Title } = Typography;

const ForgotPasswordPage = () => {
    const [submitted, setSubmitted] = React.useState(false);

    const onFinish = (values) => {
        console.log('Success:', values);
        // Simulating API call
        setSubmitted(true);
        notification.info({
            message: "Thông báo",
            description: "Nếu email tồn tại, một liên kết đặt lại mật khẩu đã được gửi."
        });
    };

    if (submitted) {
        return (
            <div style={{ padding: 50 }}>
                <Result
                    status="success"
                    title="Đã gửi yêu cầu thành công!"
                    subTitle="Vui lòng kiểm tra email của bạn để thực hiện các bước tiếp theo."
                    extra={[
                        <Button type="primary" key="home">
                            <Link to="/">Quay lại trang chủ</Link>
                        </Button>,
                        <Button key="login">
                            <Link to="/login">Đăng nhập</Link>
                        </Button>,
                    ]}
                />
            </div>
        );
    }

    return (
        <div style={{ padding: 50 }}>
            <Row justify="center">
                <Col xs={24} md={12} lg={8}>
                    <Card>
                        <Title level={2} style={{ textAlign: 'center' }}>Quên mật khẩu</Title>
                        <Form
                            layout="vertical"
                            onFinish={onFinish}
                        >
                            <Form.Item
                                label="Nhập email của bạn"
                                name="email"
                                rules={[{ required: true, type: 'email', message: 'Vui lòng nhập email hợp lệ!' }]}
                            >
                                <Input placeholder="email@example.com" />
                            </Form.Item>

                            <Form.Item>
                                <Button type="primary" htmlType="submit" block>
                                    Gửi yêu cầu
                                </Button>
                            </Form.Item>
                        </Form>
                        <div style={{ textAlign: 'center' }}>
                            Quay lại <Link to="/login">Đăng nhập</Link>
                        </div>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default ForgotPasswordPage;
