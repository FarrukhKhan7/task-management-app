import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

export default function Logout() {
  const { logout } = useAuth();
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleLogout() {
    setError("");
    try {
      await logout();
      navigate("/login");
    } catch {
      setError("Failed to log out");
    }
  }

  return (
    <>
			<button onClick={handleLogout} className="text-blue-300 hover:text-blue-400 px-2 py-1 block focus:outline-none">
					Sign Out
			</button>
      {/* Optionally show error */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mt-2 text-center">
          {error}
        </div>
      )}
    </>
  );
}