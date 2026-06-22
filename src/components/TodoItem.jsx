
const TodoItem = ({ task, onDelete, onToggleComplete }) => {

    return (
        <div className="bg-emerald-700 w-full rounded-lg flex flex-col sm:flex-row justify-between">
            <div id="item-contents" className="flex flex-1 min-w-0 flex-col gap-2 p-4">
                <h1 className={`text-2xl font-bold break-words ${task.isCompleted ? 'line-through decoration-3 text-gray-600' : 'text-orange-300'}`}>
                    {task.name}
                </h1>
                <p className={`text-lg break-words ${task.isCompleted ? 'line-through decoration-3 text-gray-600' : 'text-orange-300'}`}>
                    {task.description}
                </p>
            </div>

            <div id="item-buttons" className="flex shrink-0 justify-end items-center gap-4 px-4 pb-4 sm:p-4">
                <button
                    className="bg-emerald-600 hover:opacity-75 cursor-pointer w-fit h-fit text-white 
                        text-sm sm:text-base py-2 px-4 rounded-full shadow-md focus:outline-2 focus:outline-offset-2 
                        focus:outline-emerald-500 focus:opacity-75"
                    onClick={onToggleComplete}
                    aria-label={!task.isCompleted ? "Mark as complete" : "Mark as undo"}
                >
                    {!task.isCompleted ? 'Complete' : 'Undo'}
                </button>

                <button
                    className="bg-red-700 hover:opacity-75 cursor-pointer w-fit h-fit text-white 
                    text-sm sm:text-base py-2 px-4 rounded-full shadow-md focus:outline-2 focus:outline-offset-2 
                    focus:outline-red-500 focus:opacity-75"
                    onClick={onDelete}>
                    Delete
                </button>
            </div>
        </div>
    );
};

export default TodoItem;