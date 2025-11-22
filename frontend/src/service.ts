import Axios from "axios";

const axios = Axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export const fetchTasks = async () => {
  try {
    const response = await axios.get("/tasks");
    return response.data;
  } catch (error) {
    console.log("Error service/fetchTasks: ", error);
    throw error;
  }
};

export const fetchCompletedTasks = async () => {
  try {
    // backend: GET /tasks?completed=true
    const response = await axios.get("/tasks", {
      params: { completed: true },
    });
    return response.data;
  } catch (error) {
    console.log("Error service/fetchCompletedTasks: ", error);
    throw error;
  }
};

// (optional) if you ever want only pending tasks
export const fetchIncompleteTasks = async () => {
  try {
    const response = await axios.get("/tasks", {
      params: { completed: false },
    });
    return response.data;
  } catch (error) {
    console.log("Error service/fetchIncompleteTasks: ", error);
    throw error;
  }
};

export const createTask = async (payload: {
  body: string;
  priority: number;
}) => {
  try {
    const response = await axios.post("/task/create", payload);
    return response.data;
  } catch (error) {
    console.log("Error service/createTask: ", error);
    throw error;
  }
};

export const editTask = async (id: number, completed: boolean) => {
  try {
    const response = await axios.patch("/task/edit/" + id, {
      completed,
    });
    return response.data;
  } catch (error) {
    console.log("Error service/editTask: ", error);
    throw error;
  }
};
