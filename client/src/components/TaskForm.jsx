import { useState, useEffect } from "react";

function TaskForm({ onSave, taskToEdit, onCancel }) {
  const [title, setTitle] = useState("");

  useEffect(() => {
    setTitle(taskToEdit ? taskToEdit.title : "");
  }, [taskToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    // ✅ Only send task data (no id)
    onSave({ title });

    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="border rounded px-3 py-2 flex-grow"
      />

      <button
        type="submit"
        className="bg-green-600 text-white px-4 rounded hover:bg-green-700 transition"
      >
        {taskToEdit ? "Update" : "Add"}
      </button>

      {taskToEdit && (
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-500 text-white px-4 rounded hover:bg-gray-600 transition"
        >
          Cancel
        </button>
      )}
    </form>
  );
}

export default TaskForm;
