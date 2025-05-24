import React, { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";

const PostedTask = () => {
  const { user } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (user?.email) {
      fetch(`https://freelance-marketplace-server-tau.vercel.app/addTask?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => setTasks(data))
        .catch((err) => console.error("Failed to fetch tasks:", err));
    }
  }, [user?.email]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://freelance-marketplace-server-tau.vercel.app/addTask/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire("Deleted!", "Task has been deleted.", "success");
              const remaining = tasks.filter((task) => task._id !== id);
              setTasks(remaining);
            }
          });
      }
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-6">📋 My Posted Tasks</h2>
      <div className="overflow-x-auto">
        <table className="table-auto w-full border border-gray-200 shadow-sm">
          <thead className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
            <tr>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Category</th>
              <th className="p-3 text-left">Deadline</th>
              <th className="p-3 text-left">Budget</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length > 0 ? (
              tasks.map((task) => (
                <tr key={task._id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="p-3">{task.title}</td>
                  <td className="p-3">{task.category}</td>
                  <td className="p-3">{task.deadline}</td>
                  <td className="p-3">${task.budget}</td>
                  <td className="p-3 text-center space-x-2">
                    <Link to={`/update/${task._id}`}>
                      <button className="btn btn-sm bg-blue-500 text-white px-3 py-1 rounded">Update</button>
                    </Link>
                    <button
                      onClick={() => handleDelete(task._id)}
                      className="btn btn-sm bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                    <Link to={`/task-details/${task._id}`}>
                      <button className="btn btn-sm bg-purple-600 text-white px-3 py-1 rounded">
                        Bids
                      </button>
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center text-gray-500 p-4">
                  No tasks posted yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PostedTask;
