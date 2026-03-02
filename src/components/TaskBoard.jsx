import TaskCard from "./TaskCard";

function TaskBoard({ tasks, updateStatus, deleteTask, setSelectedTask }) {
  if (tasks.length === 0) {
    return (
      <h2 className="text-xl text-gray-500 text-center mt-10">
        No Tasks Found
      </h2>
    );
  }

  return (
    <div className="w-full">
      {/* Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            updateStatus={updateStatus}
            deleteTask={deleteTask}
            setSelectedTask={setSelectedTask}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskBoard;