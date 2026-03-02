export default function StatusPanel({ tasks, setView, setFilter }) {

  const count = (status) =>
    tasks.filter((task) => task.status === status).length;

  const goToPage = (status) => {
    setView("board");
    setFilter(status === "Total" ? "All" : status);
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">

      <Card title="Total" value={tasks.length} onClick={() => goToPage("Total")} />
      <Card title="In Progress" value={count("In Progress")} onClick={() => goToPage("In Progress")} />
      <Card title="Completed" value={count("Completed")} onClick={() => goToPage("Completed")} />
      <Card title="Deployed" value={count("Deployed")} onClick={() => goToPage("Deployed")} />

    </div>
  );
}

function Card({ title, value, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-gray-100 p-6 rounded-xl shadow-md cursor-pointer hover:shadow-xl transition"
    >
      <h3 className="text-lg font-medium">{title}</h3>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}