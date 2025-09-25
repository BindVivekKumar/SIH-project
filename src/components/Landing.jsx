import { Link } from "react-router-dom";

export function Landing() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 px-6 overflow-hidden">
      {/* Background Accent */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

      {/* Main Content */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-4 text-center drop-shadow-sm">
        Welcome to Internship Skill Hub
      </h1>
      <p className="text-gray-700 text-center mb-8 max-w-2xl text-lg">
        Discover internships, improve your skills, get mentorship, and plan your career roadmap.
      </p>

      <div className="flex gap-4">
        <Link
          to="/signup"
          className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:shadow-xl hover:bg-blue-700 transition-transform transform hover:-translate-y-1"
        >
          🚀 Get Started
        </Link>
        <Link
          to="/login"
          className="px-6 py-3 border border-blue-600 text-blue-600 rounded-xl shadow-lg hover:shadow-xl hover:bg-blue-50 transition-transform transform hover:-translate-y-1"
        >
          🔑 Login
        </Link>
      </div>

      {/* Decorative Gradient Box */}
      <div className="mt-14 w-full max-w-4xl h-72 rounded-3xl shadow-2xl bg-gradient-to-r from-blue-700 via-blue-500 to-blue-300 flex items-center justify-center">
        <span className="text-white text-3xl md:text-4xl font-bold drop-shadow-lg">
          Internship + Skills = Future Ready 🚀
        </span>
      </div>
    </div>
  );
}
