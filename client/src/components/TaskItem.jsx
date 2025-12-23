function TaskItem({ task, onEdit, onDelete }) {
  return (
    <li className="flex justify-between items-center mb-2 border-b pb-2">
      <span>{task.title}</span>

      <div className="space-x-2">
        <button
          onClick={() => onEdit(task)}
          className="text-blue-600 hover:underline"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(task._id)}
          className="text-red-600 hover:underline"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
