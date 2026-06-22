import TodoItem from "./TodoItem";

const TodoList = ({ tasks, onDeleteTask, onToggleComplete }) => {
    return (
        <ul className="w-full rounded-lg flex flex-col items-center gap-4 py-4">
            {tasks.map((task) => (
                <li key={task.id} className="w-full">
                    <TodoItem task={task} onDelete={() => onDeleteTask(task.id)} onToggleComplete={() => onToggleComplete(task.id)} />
                </li>
            ))}
        </ul>
    );
};

export default TodoList;