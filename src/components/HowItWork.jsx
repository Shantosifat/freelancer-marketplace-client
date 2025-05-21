const HowItWorks = () => {
  return (
    <section className="py-16 bg-white px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10">
        How SkillLink Works
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto text-left">
        <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-md transition">
          <h3 className="text-xl font-semibold text-blue-600 mb-2">
            1. Post a Task
          </h3>
          <p className="text-gray-600">
            Describe the task, set your budget, and choose a deadline. Simple
            and fast.
          </p>
        </div>
        <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-md transition">
          <h3 className="text-xl font-semibold text-blue-600 mb-2">
            2. Get Bids
          </h3>
          <p className="text-gray-600">
            Freelancers will bid on your task. Compare offers, chat, and pick
            the best fit.
          </p>
        </div>
        <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-md transition">
          <h3 className="text-xl font-semibold text-blue-600 mb-2">
            3. Get It Done
          </h3>
          <p className="text-gray-600">
            Work gets done, securely pay through the platform, and leave a
            review!
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
