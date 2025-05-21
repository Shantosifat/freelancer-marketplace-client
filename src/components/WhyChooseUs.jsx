import { FaShieldAlt, FaClock, FaUsers } from "react-icons/fa";

const WhyChooseUs = () => {
  return (
    <section className="py-16 bg-blue-50 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10">
        Why Choose SkillLink?
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto text-left">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
          <div className="text-3xl text-blue-500 mb-4">
            <FaShieldAlt />
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Secure & Reliable
          </h3>
          <p className="text-gray-600">
            All transactions are protected and your data stays safe with our
            trusted platform.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
          <div className="text-3xl text-blue-500 mb-4">
            <FaClock />
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Fast Hiring
          </h3>
          <p className="text-gray-600">
            Post a task and get bids within minutes. Find the right freelancer,
            right on time.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
          <div className="text-3xl text-blue-500 mb-4">
            <FaUsers />
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Vibrant Community
          </h3>
          <p className="text-gray-600">
            Thousands of skilled freelancers ready to bring your ideas to life.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
