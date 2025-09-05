import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { account } from "../appwrite/appwriteConfig";
import { Link, useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

export default function Signup() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false); // ✅ Added loading state
  const [error, setError] = useState(""); // ✅ Error message state

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const signUp = async (data) => {
    if (loading) return; // ⛔ Prevent multiple clicks

    setError("");
    setLoading(true);

    try {
      // 1️⃣ Create the account
      const response = await account.create(
        uuidv4(),
        data.email,
        data.password,
        data.name
      );
      console.log("User created:", response);

      // 2️⃣ Create session (login)
      await account.createEmailPasswordSession(data.email, data.password);

      // 3️⃣ Redirect to profile
      navigate("/profile");
    } catch (err) {
      console.error("Signup failed:", err);
      setError(err.message || "Signup failed, please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-2xl shadow-2xl">
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Create an Account
        </h2>

        {/* Show error message if signup fails */}
        {error && (
          <p className="text-center text-red-500 font-medium">{error}</p>
        )}

        <form onSubmit={handleSubmit(signUp)} className="space-y-4">
          {/* Name */}
          <div>
            <input
              type="text"
              placeholder="Enter Name"
              {...register("name", { required: true })}
              className="w-full px-4 py-2 text-gray-700 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">Name is required</p>
            )}
          </div>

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
            disabled={loading}
            className={`w-full py-2 font-semibold text-white rounded-lg transition duration-200 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </form>

        <p className="text-sm text-center text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
