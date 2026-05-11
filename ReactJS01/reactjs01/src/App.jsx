import { Outlet } from "react-router-dom";
import Header from "./components/layout/header";
import { getAccountApi } from "./util/api";
import { useContext, useEffect } from "react"
import { AuthContext } from "./components/context/auth.context";
import { Spin } from "antd";

function App() {
    const { setAuth, appLoading, setAppLoading } = useContext(AuthContext);

    useEffect(() => {
        const fetchAccount = async () => {
            const token = localStorage.getItem("access_token");
            if (token) {
                setAppLoading(true);
                const res = await getAccountApi();
                if (res && !res.message) {
                    setAuth({
                        isAuthenticated: true,
                        user: { 
                            email: res.email, 
                            name: res.name,
                            role: res.role
                        }
                    })
                } else {
                    localStorage.removeItem("access_token");
                }
                setAppLoading(false);
            } else {
                setAppLoading(false);
            }
        }
        fetchAccount()
    }, [])

    return (
        <div className="app-container">
            {appLoading === true ?
                <div style={{
                    position: "fixed", top: "50%", left: "50%",
                    transform: "translate(-50%, -50%)"
                }}>
                    <Spin size="large" tip="Đang tải ứng dụng..." />
                </div>
                :
                <>
                    <Header />
                    <div className="content-container">
                        <Outlet />
                    </div>
                </>
            }
        </div>
    )
}

export default App
