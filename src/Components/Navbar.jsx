import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="flex justify-between items-center bg-blue-600 text-white px-6 py-3 shadow-md">
      <h1 className="font-bold text-lg">🗳️ Poll App</h1>
      <div className="flex gap-4 text-sm sm:text-base">
        <Link to="/" className="hover:text-gray-200">Home</Link>
        <Link to="/create" className="hover:text-gray-200">Create Poll</Link>
        <button onClick={handleLogout} className="hover:text-gray-200">
          Logout
        </button>
      </div>
    </nav>
  );
}
