export const metadata = {
    title: 'My ToDoList App',
    description: 'This is my todolist app',
};

export default function RootLayout({ children }) {
    return (
        <html>
            <body>
                {/* add header */}
                {/* <header style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', backgroundColor: '#f0f0f0' }}>
                    <h1>My ToDoList App</h1>
                    <nav>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/auth/login">Login</a></li>
                            <li><a href="/auth/register">Register</a></li>
                        </ul>
                    </nav>
                </header> */}
                {children}
                {/* add footer */}
            </body>
        </html>
    );
}