import { useState, useEffect } from "react";
import TodoList from "./TodoList";


const TodoForm = () => {

    const [taskName, setTaskName] = useState('');
    const [taskDescription, setTaskDescription] = useState('');
    const [error, setError] = useState('');

    const [tasks, setTasks] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('tasks')) || [];
        } catch (error) {
            console.error('Error parsing tasks from localStorage:', error);
            return [];
        }
    });

    const addTask = (task) => {
        setTasks((prevTasks) => [...prevTasks, { ...task, id: Date.now(), isCompleted: false }]);
    }

    const deleteTask = (id) => {
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    }

    const toggleComplete = (id) => {
        setTasks((prevTasks) =>
            prevTasks.map((task) => task.id === id ? { ...task, isCompleted: !task.isCompleted } : task)
        );
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        if (taskName.trim() === '' || taskDescription.trim() === '') {
            setError('Task name and description are required.');
            return;
        } else {
            setError('');
        }

        if (taskName.trim().length > 50) {
            setError('Task name should not be more than 50 words.');
            return;
        } else {
            setError('');
        }

        if (taskDescription.trim().length > 100) {
            setError('Task description should not be more than 100 words.');
            return;
        } else {
            setError('');
        }

        addTask({ name: taskName, description: taskDescription });

        setTaskName('');
        setTaskDescription('');
    }

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    return (
        <div id="todo-section" className="bg-emerald-900 w-full sm:w-3/4 md:w-2/3 lg:w-1/2 min-h-screen flex flex-col items-center gap-4 rounded-lg p-8">
            <div className="w-full h-fit rounded-lg flex flex-col items-center gap-4 py-4">
                <h1 className="text-4xl font-bold">My Todo App</h1>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full mb-4">
                    <div className="task-input flex flex-col gap-2 shadow-lg">
                        <label htmlFor="taskName" className="text-lg">Task Name</label>
                        <input
                            minLength={1}
                            maxLength={50}
                            type="text"
                            id="taskName"
                            className="bg-white rounded-sm h-10 text-black pl-2 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                            value={taskName}
                            onChange={(e) => setTaskName(e.target.value)} />
                    </div>

                    <div className="task-description flex flex-col gap-2 shadow-lg">
                        <label htmlFor="taskDescription" className="text-lg">Task Description</label>
                        <input
                            minLength={1}
                            maxLength={100}
                            type="text"
                            id="taskDescription"
                            className="bg-white rounded-sm h-10 text-black pl-2 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                            value={taskDescription}
                            onChange={(e) => setTaskDescription(e.target.value)}
                        />
                    </div>
                    {error.trim() !== '' ? <p className="text-red-500 text-sm mt-1" aria-live="polite">{error}</p> : null}

                    <button
                        className="bg-emerald-600 hover:opacity-75 cursor-pointer text-white py-2 rounded-full shadow-md 
                        focus:outline-2 focus:outline-offset-2 focus:outline-emerald-500 focus:opacity-75"
                        type="submit">
                        Add Task
                    </button>
                </form>
            </div>
            <TodoList tasks={tasks} onDeleteTask={deleteTask} onToggleComplete={toggleComplete} />
        </div>
    );
};

export default TodoForm;