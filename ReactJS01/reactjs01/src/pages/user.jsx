import { notification, Table, Typography } from "antd";
import { useEffect, useState } from "react";
import { getUserApi } from "../util/api";

const { Title } = Typography;

const UserPage = () => {
    const [dataSource, setDataSource] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchUser = async () => {
            setLoading(true);
            const res = await getUserApi();
            if (res && !res.message) {
                setDataSource(res);
            } else {
                notification.error({
                    message: "Lỗi truy cập",
                    description: res?.message || "Bạn không có quyền truy cập danh sách này"
                })
            }
            setLoading(false);
        }
        fetchUser();
    }, [])

    const columns = [
        { title: 'Email', dataIndex: 'email', key: 'email' },
        { title: 'Tên', dataIndex: 'name', key: 'name' },
        { title: 'Vai trò', dataIndex: 'role', key: 'role' },
        { title: 'Ngày tạo', dataIndex: 'createdAt', key: 'createdAt', render: (date) => new Date(date).toLocaleString() },
    ];

    return (
        <div style={{ padding: 30 }}>
            <Title level={3}>Danh sách người dùng</Title>
            <Table 
                bordered 
                dataSource={dataSource} 
                columns={columns} 
                rowKey={"_id"} 
                loading={loading}
            />
        </div>
    )
}

export default UserPage;
