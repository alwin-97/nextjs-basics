import { use } from "react";

export default function DashboardLayout({ children, notifications, revenue, users, login, params }) {

    const isLoggedIn = true;

    return isLoggedIn ? (
        <div>
            <div>{children}</div>
            <div style={{ display: "flex" }}>
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div>{users}</div>
                    <div>{revenue}</div>
                </div>
                <div style={{ display: "flex", flex: 1 }}>
                    {notifications}
                </div>
            </div>
        </div>
    ) : (
        <div>
            <h1>Login</h1>
            {login}
        </div>
    )
}