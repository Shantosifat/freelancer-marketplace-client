import React, { useEffect, useState, use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";

const PostedTask = () => {
  const { user } = use(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [bidsCount, setBidsCount] = useState(
    parseInt(localStorage.getItem("bidsCount")) || 0
  );

  useEffect(() => {
    if (user?.email) {
      fetch(`https://freelance-marketplace-server-tau.vercel.app/addTask?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => setTasks(data));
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
              Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success",
              });
              const remainingData = tasks.filter((task) => task._id !== id);
              setTasks(remainingData);
            }
          });
      }
    });
  };

  const handleBidClick = () => {
    const newCount = bidsCount + 1;
    setBidsCount(newCount);
    localStorage.setItem("bidsCount", newCount);
  };

  return (
    <div className="overflow-x-auto p-6">
      <h2 className="text-2xl font-bold mb-2 text-center">
        📋 Your Posted Tasks
      </h2>
      <p className="text-center text-green-500 font-medium mb-4">
        You bid for {bidsCount} opportunities.
      </p>

      <table className="table w-full border shadow-md">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Deadline</th>
            <th>Budget</th>
            <th className="text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task._id} className="hover:bg-gray-50">
              <td>{task.title}</td>
              <td>{task.category}</td>
              <td>{task.deadline}</td>
              <td>${task.budget}</td>
              <td className="space-x-2 text-center">
                <Link to={`/updateTask/${task._id}`}>
                  <button className="btn btn-sm bg-blue-600 text-white">
                    Update
                  </button>
                </Link>
                <button
                  onClick={() => handleDelete(task._id)}
                  className="btn btn-sm bg-red-500 text-white"
                >
                  Delete
                </button>
                
                  <button
                    onClick={handleBidClick}
                    className="btn btn-sm bg-purple-600 text-white"
                  >
                    Bids
                  </button>
                
              </td>
            </tr>
          ))}
          {tasks.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center text-gray-500 py-4">
                No tasks found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PostedTask;
