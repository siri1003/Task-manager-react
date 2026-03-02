import { useState } from "react";

export default function AddTask({ addTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTask = {
      id: Date.now(),
      title,
      description,
      status: "In Progress",
    };

    addTask(newTask);

    setTitle("");
    setDescription("");
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Add New Task</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 border rounded"
          required
        />

        <textarea
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 border rounded"
          required
        />

        <button
          type="submit"
          className="bg-purple-600 text-white px-6 py-2 rounded"
        >
          Add Task
        </button>
      </form>
    </div>
  );
}