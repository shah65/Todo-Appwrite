import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { account } from "../appwrite/appwriteConfig";

const Login = () => {
  const navigate = useNavigate();
    const [user, setUser] = useState(null); // store logged-in user

  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const login = async (data) => {
  setError("");

  try {
    // Create a session first
    await account.createEmailPasswordSession(data.email, data.password);

    // Get current user details after login
    const current = await account.get();
    setUser(current)

    navigate("/profile");
  } catch (er) {
    // 🔴 UPDATED ERROR HANDLING BELOW
    if (er.message.includes("session is active")) {
      setError("⚠️ You are already logged in. Please log out first.");
    } else if (er.message.includes("Invalid credentials")) {
      setError("❌ Incorrect email or password. Try again.");
    } else {
      setError("Something went wrong. Please try again later.");
    }
  }
   
};




  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 space-y-6">
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Login to Your Account
        </h2>

        {/* Error message */}
        {error && (
          <p className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-lg text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit(login)} className="space-y-4">
          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Enter Email"
              {...register("email", { required: true })}
              className="w-full px-4 py-2 text-gray-700 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">Email is required</p>
            )}
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              placeholder="Enter Password"
              {...register("password", { required: true })}
              className="w-full px-4 py-2 text-gray-700 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                Password is required
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2 font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition duration-200"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
