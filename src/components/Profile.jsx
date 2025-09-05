import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { account } from "../appwrite/appwriteConfig";
// import TodoForm and Todos if you have them
import TodoForm from "../components/TodoForm";
import Todos from "../components/Todos";

function Profile() {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔑 Runs when component first mounts
  useEffect(() => {
    const getUser = async () => {
      try {
        const user = await account.get(); // ✅ must await here
        setUserDetails(user);
      } catch (error) {
        console.error("No active session:", error);
        setUserDetails(null); // no user logged in
      } finally {
        setLoading(false); // stop loading
      }
    };

    getUser();
  }, []);

  const logout = async () => {
    try {
      await account.deleteSession("current"); // logs out only current session
      setUserDetails(null)
      navigate("/login"); // redirect to homepage/login
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-lg text-gray-600 animate-pulse">Loading profile...</p>
      </div>
    );
  }

  return (
    <>
      {userDetails ? (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
          {/* Profile Card */}
          <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-lg text-center">
            <h1 className="text-3xl font-bold text-gray-800">
              Welcome, {userDetails.name}! 🎉
            </h1>
            <p className="text-gray-600 mt-2">{userDetails.email}</p>

            <button
              onClick={logout}
              className="mt-6 w-full py-2 font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 transition duration-200"
            >
              Logout
            </button>
          </div>

          {/* Example todo section if you have it */}
          <div className="w-full max-w-2xl mt-10">
            <TodoForm />  
            <Todos /> 
            <p className="text-gray-500 text-center italic">
              Your Todos will show here...
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
          <p className="mb-4 text-gray-700 text-lg">
            Please login to see your profile
          </p>
          <Link
            to="/"
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Login
          </Link>
        </div>
      )}
    </>
  );
}

export default Profile;
