import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import TaskBoard from "./components/TaskBoard";
import AddTask from "./components/AddTask";
import Dashboard from "./components/Dashboard";

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("tasks");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [view, setView] = useState("dashboard");
  const [filter, setFilter] = useState("All");
  const [selectedTask, setSelectedTask] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks((prev) => [...prev, task]);
    setView("board");
    setFilter("All");
  };

  const updateStatus = (id, status) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter((task) => task.status === filter);

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-700 via-purple-600 to-indigo-800 flex items-center justify-center p-6">
      <div className="w-full max-w-7xl bg-white rounded-2xl shadow-2xl flex overflow-hidden">

        <Sidebar setView={setView} setFilter={setFilter} />

        <div className="flex-1 p-8 overflow-y-auto">

          {view === "dashboard" && (
            <Dashboard tasks={tasks} />
          )}

          {view === "board" && (
            <TaskBoard
              tasks={filteredTasks}
              updateStatus={updateStatus}
              deleteTask={deleteTask}
              setSelectedTask={setSelectedTask}
            />
          )}

          {view === "add" && (
            <AddTask addTask={addTask} />
          )}

        </div>
      </div>

      {/* TASK POPUP */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-96 shadow-xl">
            <h3 className="text-xl font-bold mb-2">
              {selectedTask.title}
            </h3>

            <p className="mb-4">{selectedTask.description}</p>

            <p className="text-purple-600 font-semibold">
              Status: {selectedTask.status}
            </p>

            <button
              onClick={() => setSelectedTask(null)}
              className="mt-4 bg-purple-600 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;