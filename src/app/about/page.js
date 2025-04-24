export const metadata = {
    title: 'About | My App',
    description: 'This is the about page of my app',
};
// static metadata

export default function About() {
    return (
        <div>
            <h1>About</h1>
            <p>
                This is a sample application that allows you to manage your tasks efficiently.
                You can add, edit, and delete tasks as needed. The application is built using Next.js and React.
                It is designed to be user-friendly and responsive, ensuring a smooth experience across devices.
                The application also features a dark mode for better visibility in low-light environments.
                You can easily switch between light and dark modes based on your preference.
                The application is built with a focus on performance and accessibility, ensuring that all users can navigate and use the app with ease.
            </p>
        </div>
    )
}