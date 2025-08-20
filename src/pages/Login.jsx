import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      navigate("/account");
    }
  };

  return (
    <div className="flex flex-col justify-center min-h-screen bg-gray-50 px-6">
      <div className="mb-8 text-left">
        <h2 className="text-2xl font-bold">Signin to your</h2>
        <h2 className="text-2xl font-bold">PopX account</h2>
        <p className="text-gray-600 text-sm mt-2">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="flex flex-col text-left">
          <label className="text-sm font-semibold text-purple-600">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email address"
            className="mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <div className="flex flex-col text-left">
          <label className="text-sm font-semibold text-purple-600">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <button
          type="submit"
          disabled={!email || !password}
          className={`w-full py-3 rounded-md font-medium ${
            email && password
              ? "bg-purple-600 text-white"
              : "bg-gray-300 text-white cursor-not-allowed"
          }`}
        >
          Login
        </button>
      </form>
    </div>
  );
}
