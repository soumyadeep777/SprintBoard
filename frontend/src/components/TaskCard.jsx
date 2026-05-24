import API from "../services/api";

import { useDraggable } from "@dnd-kit/core";

function TaskCard({ task, fetchTasks }) {

  const { attributes, listeners, setNodeRef, transform } =
    useDraggable({
      id: task._id,
    });

  const style = transform
    ? {
        transform: `translate(${transform.x}px, ${transform.y}px)`,
      }
    : undefined;

  const updateStatus = async (newStatus) => {
    try {

      await API.put(`/tasks/${task._id}`, {
        status: newStatus,
      });

      fetchTasks();

    } catch (error) {
      console.log(error);
    }
  };

  const deleteTask = async () => {
    try {

      await API.delete(`/tasks/${task._id}`);

      fetchTasks();

    } catch (error) {
      console.log(error);
    }
  };

  const priorityColor = () => {

    if (task.priority === "High") {
      return "bg-red-600";
    }

    if (task.priority === "Medium") {
      return "bg-yellow-600";
    }

    return "bg-green-600";
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-slate-700 p-5 rounded-2xl mb-4 shadow-md"
    >

      {/* Drag Handle */}
      <div
        {...listeners}
        {...attributes}
        className="cursor-grab active:cursor-grabbing"
      >

        <div className="flex justify-between items-start">

          <h3 className="font-bold text-lg">
            {task.title}
          </h3>

          <span className="text-slate-400 text-sm">
            Drag
          </span>

        </div>

      </div>

      <p className="text-sm text-slate-300 mt-3">
        {task.description}
      </p>

      <div className="flex justify-between items-center mt-4">

        <span
          className={`${priorityColor()} px-3 py-1 rounded-lg text-sm`}
        >
          {task.priority}
        </span>

        {task.deadline && (
          <span className="text-sm text-slate-300">
            Due: {new Date(task.deadline).toLocaleDateString()}
          </span>
        )}

      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 mt-5 flex-wrap">

        <button
          onClick={() => updateStatus("Todo")}
          className="bg-slate-600 hover:bg-slate-500 px-3 py-1 rounded-lg text-sm"
        >
          Todo
        </button>

        <button
          onClick={() => updateStatus("In Progress")}
          className="bg-yellow-600 hover:bg-yellow-500 px-3 py-1 rounded-lg text-sm"
        >
          Progress
        </button>

        <button
          onClick={() => updateStatus("Done")}
          className="bg-green-600 hover:bg-green-500 px-3 py-1 rounded-lg text-sm"
        >
          Done
        </button>

        <button
          onClick={deleteTask}
          className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg text-sm"
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default TaskCard;