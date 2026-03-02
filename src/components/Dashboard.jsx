export default function Dashboard({ tasks }) {
  const total = tasks.length;
  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;
  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-gray-100 p-6 rounded-xl shadow">
          <h3 className="text-lg">Total</h3>
          <p className="text-3xl font-bold">{total}</p>
        </div>

        <div className="bg-gray-100 p-6 rounded-xl shadow">
          <h3 className="text-lg">In Progress</h3>
          <p className="text-3xl font-bold">{inProgress}</p>
        </div>

        <div className="bg-gray-100 p-6 rounded-xl shadow">
          <h3 className="text-lg">Completed</h3>
          <p className="text-3xl font-bold">{completed}</p>
        </div>

      </div>
    </div>
  );
}