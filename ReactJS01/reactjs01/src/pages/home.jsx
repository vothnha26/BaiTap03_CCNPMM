import { CrownOutlined } from '@ant-design/icons';
import { Result, Typography } from 'antd';

const { Title, Paragraph } = Typography;

const HomePage = () => {
    return (
        <div style={{ padding: 20 }}>
            <Result
                icon={<CrownOutlined style={{ color: '#1890ff' }} />}
                title={<Title level={2}>FullStack với ExpressJS - ReactJS - MongoDB</Title>}
                subTitle={
                    <div style={{ marginTop: 20 }}>
                        <Paragraph strong style={{ fontSize: '18px' }}>
                            Tác giả: Võ Thanh Nhã
                        </Paragraph>
                        <Paragraph>
                            Chào mừng bạn đến với ứng dụng quản lý người dùng sử dụng JSON Web Token.
                        </Paragraph>
                    </div>
                }
            />
        </div>
    )
}

export default HomePage;
