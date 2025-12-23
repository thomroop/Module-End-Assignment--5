import { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";
import taskService from "../services/taskService";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [taskToEdit, setTaskToEdit] = useState(null);

  // Fetch tasks from backend
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await taskService.getTasks();
        setTasks(data);
      } catch (error) {
        console.error("Failed to fetch tasks");
      }
    };
    fetchTasks();
  }, []);

  // Add or update task
  const handleSave = async (taskData) => {
    try {
      if (taskToEdit) {
        const updatedTask = await taskService.updateTask(
          taskToEdit._id,
          taskData
        );
        setTasks(
          tasks.map((t) =>
            t._id === updatedTask._id ? updatedTask : t
          )
        );
        setTaskToEdit(null);
      } else {
        const newTask = await taskService.createTask(taskData);
        setTasks([...tasks, newTask]);
      }
    } catch (error) {
      console.error("Error saving task");
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    try {
      await taskService.deleteTask(id);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (error) {
      console.error("Error deleting task");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 mt-10 border rounded shadow">
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>

      <TaskForm
        onSave={handleSave}
        taskToEdit={taskToEdit}
        onCancel={() => setTaskToEdit(null)}
      />

      {tasks.length === 0 ? (
        <p className="text-gray-600">No tasks yet.</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onEdit={setTaskToEdit}
              onDelete={() => handleDelete(task._id)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
