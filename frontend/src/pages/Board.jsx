import { useEffect, useState } from "react";

import {
  DndContext,
  closestCenter,
  useDroppable,
} from "@dnd-kit/core";

import Sidebar from "../components/Sidebar";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

import API from "../services/api";

function Column({ id, title, tasks, fetchTasks }) {

  const { setNodeRef } = useDroppable({
    id,
  });

  return (
    <div
      ref={setNodeRef}
      className="bg-slate-800 p-5 rounded-2xl min-h-[500px]"
    >

      <h2 className="text-2xl font-bold mb-5">
        {title}
      </h2>

      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          fetchTasks={fetchTasks}
        />
      ))}

    </div>
  );
}

function Board() {

  const [tasks, setTasks] = useState([]);

  const [search, setSearch] = useState("");

  const [priorityFilter, setPriorityFilter] = useState("All");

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

  const handleDragEnd = async (event) => {

    const { active, over } = event;

    if (!over) return;

    const taskId = active.id;

    const newStatus = over.id;

    try {

      await API.put(`/tasks/${taskId}`, {
        status: newStatus,
      });

      fetchTasks();

    } catch (error) {
      console.log(error);
    }
  };

  // Search + Filter
  const filteredTasks = tasks.filter((task) => {

    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase());

    const matchesPriority =
      priorityFilter === "All" ||
      task.priority === priorityFilter;

    return matchesSearch && matchesPriority;
  });

  const todoTasks = filteredTasks.filter(
    (task) => task.status === "Todo"
  );

  const progressTasks = filteredTasks.filter(
    (task) => task.status === "In Progress"
  );

  const doneTasks = filteredTasks.filter(
    (task) => task.status === "Done"
  );

  return (
    <div className="flex min-h-screen bg-slate-900 text-white">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-4xl font-bold mb-8">
          Task Board
        </h1>

        <TaskForm fetchTasks={fetchTasks} />

        {/* Search + Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">

          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 p-3 rounded-xl bg-slate-800 outline-none"
          />

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="p-3 rounded-xl bg-slate-800 outline-none"
          >
            <option value="All">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

        </div>

        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <Column
              id="Todo"
              title="Todo"
              tasks={todoTasks}
              fetchTasks={fetchTasks}
            />

            <Column
              id="In Progress"
              title="In Progress"
              tasks={progressTasks}
              fetchTasks={fetchTasks}
            />

            <Column
              id="Done"
              title="Done"
              tasks={doneTasks}
              fetchTasks={fetchTasks}
            />

          </div>

        </DndContext>

      </div>
    </div>
  );
}

export default Board;