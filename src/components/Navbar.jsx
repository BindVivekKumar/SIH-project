import { Link } from "react-router-dom";
import { User, Home } from "lucide-react";

export function Navbar() {
  return (
    <nav className="bg-white border-b px-6 py-4 flex justify-between items-center shadow-sm">
      <div className="text-xl font-bold text-blue-600">Internship Skill Hub</div>
      <div className="flex items-center gap-4">
        <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
        <Link to="/login" className="text-gray-700 hover:text-blue-600">Login</Link>
        <Link to="/signup" className="text-gray-700 hover:text-blue-600">Signup</Link>
        <User className="w-5 h-5 text-gray-700"/>
      </div>
    </nav>
  );
}
