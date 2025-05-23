import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import Header from './Header';
import Footer from './Footer';

const TaskDetails = () => {
  const task = useLoaderData();
  const {_id} = useParams()
  console.log(task, _id);

//   if (!task) return <p className="text-center mt-10 text-gray-500">Loading...</p>;

  const { title, description, category, budget, deadline } = task;

  return (
    <div>
        <Header></Header>
        <div className="max-w-4xl mx-auto mt-10 p-6 rounded-xl shadow-xl bg-white border border-gray-200">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-lg mb-6">
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="text-sm mt-1">Deadline: <span className="font-semibold">{deadline}</span></p>
      </div>

      {/* Category + Budget */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <span className="inline-block bg-yellow-100 text-yellow-800 text-sm font-medium px-3 py-1 rounded-full">
          📂 {category}
        </span>
        <span className="text-xl font-bold text-green-600">
          💰 Budget: ${budget}
        </span>
      </div>

      {/* Description */}
      <div>
        <h2 className="text-xl font-semibold mb-2">📝 Task Description</h2>
        <p className="text-gray-700 leading-relaxed">{description}</p>
      </div>

      {/* Call to Action (Optional) */}
      <div className="mt-10 text-center">
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition">
          🚀 Apply to This Task
        </button>
      </div>
    </div>
    <Footer></Footer>
    </div>
  );
};

export default TaskDetails;
