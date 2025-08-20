import React from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-between min-h-screen bg-gray-50 text-center">
      {/* Circles */}
      <div className="mt-20 flex flex-col items-center space-y-4">
        <div className="w-10 h-10 rounded-full bg-yellow-500 text-white flex items-center justify-center font-bold">
          1
        </div>
        <div className="w-10 h-10 rounded-full bg-yellow-500 text-white flex items-center justify-center font-bold">
          2
        </div>
      </div>

      {/* Content */}
      <div className="px-6 mb-12">
        <h2 className="text-xl font-semibold">Welcome to PopX</h2>
        <p className="text-gray-600 text-sm mt-2">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <button
          onClick={() => navigate("/signup")}
          className="w-full py-3 mt-6 rounded-lg bg-purple-600 text-white font-medium cursor-pointer"
        >
          Create Account
        </button>
        <button
          onClick={() => navigate("/login")}
          className="w-full py-3 mt-3 rounded-lg bg-purple-200 text-gray-700 font-medium cursor-pointer"
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}
