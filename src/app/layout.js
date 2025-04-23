export const metadata = {
    title: 'My ToDoList App',
    description: 'This is my todolist app',
};

export default function RootLayout({ children }) {
    return (
        <html>
            <body>
                {children}
            </body>
        </html>
    );
}