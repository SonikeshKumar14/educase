import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: "yes",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/account");
  };

  return (
    <div className="flex flex-col justify-center min-h-screen bg-gray-50 px-6">
      <div className="mb-6 text-left">
        <h2 className="text-2xl font-bold">Create your</h2>
        <h2 className="text-2xl font-bold">PopX account</h2>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {["fullName", "phone", "email", "password", "company"].map((field) => (
          <div key={field} className="flex flex-col text-left">
            <label className="text-sm font-semibold text-purple-600">
              {field === "fullName" && "Full Name"}
              {field === "phone" && "Phone number"}
              {field === "email" && "Email address"}
              {field === "password" && "Password"}
              {field === "company" && "Company name"}
              {["fullName", "phone", "email", "password"].includes(field) && (
                <span className="text-red-500">*</span>
              )}
            </label>
            <input
              type={field === "password" ? "password" : "text"}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              placeholder="Marry Doe"
              className="mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-400"
            />
          </div>
        ))}

        {/* Radio */}
        <div className="flex flex-col text-left">
          <label className="text-sm font-semibold text-purple-600">
            Are you an Agency?<span className="text-red-500">*</span>
          </label>
          <div className="flex space-x-6 mt-2">
            {["yes", "no"].map((val) => (
              <label key={val} className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="isAgency"
                  value={val}
                  checked={formData.isAgency === val}
                  onChange={handleChange}
                  className="text-purple-600 focus:ring-purple-500"
                />
                <span className="capitalize">{val}</span>
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 mt-6 rounded-lg bg-purple-600 text-white font-medium"
        >
          Create Account
        </button>
      </form>
    </div>
  );
}
