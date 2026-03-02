export default function TaskCard({ task, updateStatus, deleteTask, setSelectedTask }) {
  return (
    <div
      onClick={() => setSelectedTask(task)}
      className="bg-white p-5 rounded-xl shadow flex justify-between items-center mb-4 cursor-pointer hover:shadow-lg"
    >
      <div className="flex items-center">

        <input
          type="checkbox"
          checked={task.status === "Completed"}
          onChange={(e) => {
            e.stopPropagation();
            updateStatus(
              task.id,
              task.status === "Completed"
                ? "In Progress"
                : "Completed"
            );
          }}
          className="w-5 h-5 mr-4 cursor-pointer"
        />

        <div>
          <h3
            className={`text-lg font-semibold ${
              task.status === "Completed"
                ? "line-through text-gray-400"
                : ""
            }`}
          >
            {task.title}
          </h3>

          <p className="text-gray-600">{task.description}</p>

          <span className="text-sm text-purple-600 font-medium">
            {task.status}
          </span>
        </div>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          deleteTask(task.id);
        }}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
      >
        Delete
      </button>
    </div>
  );
}