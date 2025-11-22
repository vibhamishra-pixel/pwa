import { useEffect, useState } from "react";
import { ChangeEvent, FormEvent} from "react";
import toast from "react-hot-toast";
import { IoArrowBack } from "react-icons/io5";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { fetchCompletedTasks } from "../service"; 
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

type Task = {
  id: number;
  body: string;
  priority: number;
  completed: boolean;
};

const Done = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const data = await fetchCompletedTasks();
      setTasks(data);
    })();
  }, []);

  return (
    <div style={{ maxWidth: 480, margin: "0 auto", padding: 16 }}>
      <h1>Completed Tasks</h1>

      {loading && <p>Loading…</p>}

      {!loading && tasks.length === 0 && (
        <p>No completed tasks yet. Finish some tasks first!</p>
      )}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              border: "1px solid #444",
              borderRadius: 8,
              padding: "8px 12px",
              marginBottom: 8,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ textDecoration: "line-through" }}>{task.body}</span>
            <span style={{ fontSize: 12, opacity: 0.7 }}>
              Priority: {task.priority}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Done;
