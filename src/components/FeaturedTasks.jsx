const featuredTasks = [
  {
    title: "Logo Design for Startup",
    budget: "$50 - $100",
    deadline: "3 Days",
    category: "Design",
  },
  {
    title: "Fix React App Bugs",
    budget: "$30",
    deadline: "1 Day",
    category: "Development",
  },
  {
    title: "Translate Document (English to Spanish)",
    budget: "$20",
    deadline: "2 Days",
    category: "Translation",
  },
];

const FeaturedTasks = () => {
  return (
    <section className="py-16 bg-white px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10 text-center">
        Featured Tasks
      </h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {featuredTasks.map((task, idx) => (
          <div
            key={idx}
            className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-md transition"
          >
            <h3 className="text-lg font-semibold text-blue-600 mb-2">
              {task.title}
            </h3>
            <p className="text-sm text-gray-700 mb-1">
              <strong>Budget:</strong> {task.budget}
            </p>
            <p className="text-sm text-gray-700 mb-1">
              <strong>Deadline:</strong> {task.deadline}
            </p>
            <p className="text-sm text-gray-700">
              <strong>Category:</strong> {task.category}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedTasks;
