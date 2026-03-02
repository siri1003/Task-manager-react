import { FaTachometerAlt, FaTasks, FaSpinner, FaCheckCircle, FaPlus } from "react-icons/fa";

function Sidebar({ setView, setFilter }) {
  return (
    <div className="w-64 bg-gradient-to-b from-purple-700 to-indigo-600 text-white p-6 space-y-6">

      <h1 className="text-2xl font-bold mb-8">Task Manager</h1>

      <button
        onClick={() => setView("dashboard")}
        className="flex items-center gap-3 w-full hover:bg-white hover:text-purple-700 p-3 rounded-lg"
      >
        <FaTachometerAlt /> Dashboard
      </button>

      <button
        onClick={() => {
          setView("board");
          setFilter("All");
        }}
        className="flex items-center gap-3 w-full hover:bg-white hover:text-purple-700 p-3 rounded-lg"
      >
        <FaTasks /> All Tasks
      </button>

      <button
        onClick={() => {
          setView("board");
          setFilter("In Progress");
        }}
        className="flex items-center gap-3 w-full hover:bg-white hover:text-purple-700 p-3 rounded-lg"
      >
        <FaSpinner /> In Progress
      </button>

      <button
        onClick={() => {
          setView("board");
          setFilter("Completed");
        }}
        className="flex items-center gap-3 w-full hover:bg-white hover:text-purple-700 p-3 rounded-lg"
      >
        <FaCheckCircle /> Completed
      </button>

      <button
        onClick={() => setView("add")}
        className="flex items-center gap-3 w-full hover:bg-white hover:text-purple-700 p-3 rounded-lg"
      >
        <FaPlus /> Add Task
      </button>

    </div>
  );
}

export default Sidebar;