export default async function TaskList(){

    await new Promise(resolve =>{
        setTimeout(() => {
            resolve("Intentionally delayed");
        }, 2000);
    })

    return (
        <div>
            <h1>Task List</h1>
            <ul>
                <li>Task 1</li>
                <li>Task 2</li>
                <li>Task 3</li>
            </ul>
        </div>
    )
}