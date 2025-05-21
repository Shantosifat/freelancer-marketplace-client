import { Link } from 'react-router';
import { FaWrench, FaRoad, FaCarCrash } from 'react-icons/fa';

const Error = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 px-4 text-center">
      <div className="text-6xl text-red-500 mb-4">
        <FaCarCrash />
      </div>
      <h1 className="text-5xl font-extrabold text-gray-800 mb-3">404</h1>
      <p className="text-xl font-semibold text-gray-700 mb-2">
        Uh-oh! You've hit a dead end 🛑
      </p>
      <p className="text-gray-600 max-w-md mb-6">
        This page broke down on the freeway. Maybe the link took a wrong turn?
      </p>
      <Link
        to="/"
        className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-full transition duration-300 flex items-center space-x-2"
      >
        <FaRoad />
        <span>Back to Garage</span>
      </Link>
      <div className="mt-10 text-3xl flex items-center space-x-6 text-gray-500">
        <FaCarCrash />
        <FaWrench />
        <FaRoad />
      </div>
    </div>
  );
};

export default Error;
