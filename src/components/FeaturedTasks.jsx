import React, { useEffect, useState } from "react";

const FeaturedTasks = () => {
  const [recentTasks, setRecentTasks] = useState([]);

  useEffect(() => {
    fetch("https://freelance-marketplace-server-tau.vercel.app/recentTasks")
      .then((res) => res.json())
      .then((data) => setRecentTasks(data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">
        🔥 Tasks Closing Soon
      </h2>

      {recentTasks.length === 0 ? (
        <p className="text-center text-gray-500">No tasks found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentTasks.map((task) => (
            <div key={task._id} className="border p-4 shadow rounded-md">
              <h3 className="text-xl font-semibold">{task.title}</h3>
              <p className="text-gray-400">
                Deadline: {new Date(task.deadline).toLocaleDateString()}
              </p>
              <p className="text-gray-400">Category: {task.category}</p>
              <p className="text-gray-400 font-medium mt-2">
                Budget: ${task.budget}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeaturedTasks;
