import React, { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";

const BrowseTasks = () => {
    const allTasks = useLoaderData()
    // console.log(allTasks);
//   const [tasks, setTasks] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:3000/addTask") // 🔁 Replace with your backend API
//       .then((res) => res.json())
//       .then((data) => setTasks(data))
//       .catch((error) => console.error("Error fetching tasks:", error));
//   }, []);

  return (
    <div className="p-6 md:p-12 lg:p-16">
      <h2 className="text-3xl font-bold text-center mb-8">📋 Browse All Tasks</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {allTasks.map((task) => (
          <div key={task._id} className="bg-white border rounded-lg shadow hover:shadow-lg transition duration-300">
            <div className="p-4 space-y-2">
              <h3 className="text-xl font-semibold text-black">{task.title}</h3>
              <p className="text-gray-600 text-sm">🗂 Category: {task.category}</p>
              <p className="text-gray-600 text-sm">💰 Budget: ${task.budget}</p>
              <p className="text-gray-500 text-sm">📅 Deadline: {task.deadline}</p>
              <p className="text-sm text-gray-700">{task.description.slice(0, 80)}...</p>
              <Link to={`/task-details/${task._id}`}>
                <button className="btn btn-sm btn-outline btn-primary mt-3 w-full">See Details</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrowseTasks;
