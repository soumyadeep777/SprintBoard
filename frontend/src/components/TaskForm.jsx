import { useState } from "react";
import API from "../services/api";

function TaskForm({ fetchTasks }) {

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Todo",
    deadline: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await API.post("/tasks", formData);

      fetchTasks();

      setFormData({
        title: "",
        description: "",
        priority: "Medium",
        status: "Todo",
        deadline: "",
      });

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-800 p-6 rounded-2xl mb-8 shadow-lg"
    >

      <h2 className="text-2xl font-bold mb-5">
        Create Task
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={formData.title}
          onChange={handleChange}
          className="p-3 rounded-lg bg-slate-700 outline-none"
          required
        />

        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          className="p-3 rounded-lg bg-slate-700 outline-none"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

      </div>

      <textarea
        name="description"
        placeholder="Task Description"
        value={formData.description}
        onChange={handleChange}
        className="w-full p-3 rounded-lg bg-slate-700 outline-none mt-4"
      />

      <input
        type="date"
        name="deadline"
        value={formData.deadline}
        onChange={handleChange}
        className="w-full p-3 rounded-lg bg-slate-700 outline-none mt-4"
      />

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg mt-4"
      >
        Add Task
      </button>

    </form>
  );
}

export default TaskForm;