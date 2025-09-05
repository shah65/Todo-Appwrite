import { useEffect, useState } from "react";
import React from "react";
import { database } from "../appwrite/appwriteConfig";

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);

  const getDocument = async () => {
    try {
      setLoading(true);
      const res = await database.listDocuments(
        "68b512f500182a22c48b",
        "todos"
      );
      setTodos(res.documents);
    } catch (error) {
      console.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (id) => {
    try {
      await database.deleteDocument("68b512f500182a22c48b", "todos", id);
      setTodos((prev) => prev.filter((item) => item.$id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getDocument();
  }, []);

  return (
    <div className="max-w-2xl mx-auto mt-10 px-6">
      <h1 className="text-3xl font-extrabold text-center text-indigo-600 mb-6">
        📋 Todo List
      </h1>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : todos.length === 0 ? (
        <p className="text-center text-gray-400">No todos found 🚀</p>
      ) : (
        <div className="space-y-4">
          {todos.map((item) => (
  <div
    key={item.$id}
    className="bg-white shadow-md rounded-xl p-4 flex items-center justify-between border border-gray-100 hover:shadow-lg transition"
  >
    <div>
      <p className="text-gray-800 font-medium">  {item.todo}</p>
    </div>
    <button
      onClick={() => deleteItem(item.$id)}
      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-semibold transition"
    >
      Delete
    </button>
  </div>
))}

        </div>
      )}
    </div>
  );
};

export default Todos;
