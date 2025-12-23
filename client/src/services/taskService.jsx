import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks/";

// Get token from localStorage
const getToken = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.token;
};

// Axios config with JWT
const config = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`,
  },
});

// Get all tasks
const getTasks = async () => {
  const res = await axios.get(API_URL, config());
  return res.data;
};

// Create new task
const createTask = async (taskData) => {
  const res = await axios.post(API_URL, taskData, config());
  return res.data;
};

// Update task
const updateTask = async (id, taskData) => {
  const res = await axios.put(API_URL + id, taskData, config());
  return res.data;
};

// Delete task
const deleteTask = async (id) => {
  const res = await axios.delete(API_URL + id, config());
  return res.data;
};

export default {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
