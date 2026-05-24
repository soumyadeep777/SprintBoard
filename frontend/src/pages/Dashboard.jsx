import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import API from "../services/api";

function Dashboard() {

  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {

      const res = await API.get("/tasks");

      setTasks(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const totalTasks = tasks.length;

  const todoTasks = tasks.filter(
    (task) => task.status === "Todo"
  ).length;

  const progressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const doneTasks = tasks.filter(
    (task) => task.status === "Done"
  ).length;

  return (
    <div className="flex min-h-screen bg-slate-900 text-white">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-4xl font-bold mb-10">
          Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          {/* Total */}
          <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">

            <h2 className="text-xl font-semibold mb-2">
              Total Tasks
            </h2>

            <p className="text-5xl font-bold text-blue-400">
              {totalTasks}
            </p>

          </div>

          {/* Todo */}
          <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">

            <h2 className="text-xl font-semibold mb-2">
              Todo
            </h2>

            <p className="text-5xl font-bold text-orange-400">
              {todoTasks}
            </p>

          </div>

          {/* Progress */}
          <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">

            <h2 className="text-xl font-semibold mb-2">
              In Progress
            </h2>

            <p className="text-5xl font-bold text-yellow-400">
              {progressTasks}
            </p>

          </div>

          {/* Done */}
          <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">

            <h2 className="text-xl font-semibold mb-2">
              Completed
            </h2>

            <p className="text-5xl font-bold text-green-400">
              {doneTasks}
            </p>

          </div>

        </div>

        {/* Recent Tasks */}
        <div className="mt-12">

          <h2 className="text-3xl font-bold mb-6">
            Recent Tasks
          </h2>

          <div className="space-y-4">

            {tasks.slice(0, 5).map((task) => (
              <div
                key={task._id}
                className="bg-slate-800 p-5 rounded-2xl flex justify-between items-center"
              >

                <div>

                  <h3 className="text-lg font-semibold">
                    {task.title}
                  </h3>

                  <p className="text-slate-400 mt-1">
                    {task.description}
                  </p>

                </div>

                <span className="bg-blue-600 px-4 py-2 rounded-lg text-sm">
                  {task.status}
                </span>

              </div>
            ))}

          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;