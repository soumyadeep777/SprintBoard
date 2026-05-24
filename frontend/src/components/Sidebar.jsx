import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="w-64 h-screen bg-slate-800 p-5">

      <h1 className="text-2xl font-bold mb-10">
        SprintBoard
      </h1>

      <div className="flex flex-col gap-4">

        <Link
          to="/dashboard"
          className="bg-slate-700 p-3 rounded-lg hover:bg-slate-600"
        >
          Dashboard
        </Link>

        <Link
          to="/board"
          className="bg-slate-700 p-3 rounded-lg hover:bg-slate-600"
        >
          Task Board
        </Link>

        <button
          onClick={logout}
          className="bg-red-600 p-3 rounded-lg hover:bg-red-700 mt-10"
        >
          Logout
        </button>

      </div>
    </div>
  );
}

export default Sidebar;