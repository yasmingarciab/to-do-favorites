import type { task } from "../types";
import { useFavorites } from "../context/FavoritesContext";
import FavoriteButton from "../components/FavoriteButton";
import { useState } from "react";

function Home() {
  const [tasks, setTasks] = useState<task[]>([]);
  const [newTask, setNewTask] = useState("");

  const { toggleFavorite, isFavorite } = useFavorites();

  const handleAddTask = () => {
    if (newTask.trim() === "") return;

    const novaTarefa: task = {
      id: Date.now(),
      text: newTask,
      isDone: false,
      isFavorite: false,
    };

    setTasks([...tasks, novaTarefa]);
    setNewTask("");
  };

  const toggleTaskDone = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, isDone: !task.isDone } : task
      )
    );
  };

  return (
    <div className="header" style={{ maxWidth: "600px", margin: "0 auto", padding: "2rem" }}>
      <h1>To-Do List</h1>

      <div className="input" style={{ marginBottom: "1.5rem" }}>
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          style={{ padding: "0.5rem", width: "70%", marginRight: "0.5rem" }}
        />
        <button onClick={handleAddTask} style={{ padding: "0.5rem 1rem" }}>
          Add
        </button>
      </div>

      <div className="output">
        {tasks.length === 0 ? (
          <p>No tasks around here...</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {tasks.map((task) => (
              <li
                key={task.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0.2rem "
                }}
              >
                <span
                  onClick={() => toggleTaskDone(task.id)}
                  style={{
                    cursor: "pointer",
                    textDecoration: task.isDone ? "line-through" : "none",
                    flex: 1,
                  }}
                >
                  {task.text}
                </span>
                <div onClick={(e) => e.stopPropagation()}>
                  <FavoriteButton
                    isFavorite={isFavorite(task)}
                    onClick={() => toggleFavorite(task)}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Home;
