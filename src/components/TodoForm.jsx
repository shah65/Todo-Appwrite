import React, { useState } from 'react'
import {database} from '../appwrite/appwriteConfig'
 import { v4 as uuidv4 } from "uuid";

 const TodoForm = () => {
  const [todo,setTodo] = useState('')
  const handleSubmit = (e) =>{
    e.preventDefault()
    const promise = database.createDocument("68b512f500182a22c48b","todos",uuidv4(),{
      todo
    })
      promise.then(
    (res) => {
      console.log("Document created:", res);
    },
    (err) => {
      console.error("Error creating document:", err);
    }
  );
//window.location.reload()
//e.target.reset()
setTodo('')
  }

return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Add a Todo
        </h1>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            name="todo"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            placeholder="Enter your task..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 text-gray-700"
            required
          />

          <button
            type="submit"
            className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl shadow-md transition duration-200"
          >
            Add
          </button>
        </form>
      </div>
    </div>
  );
}

export default TodoForm