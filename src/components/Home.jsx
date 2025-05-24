import React from "react";
import HowItWorks from "./HowItWork";
import WhyChooseUs from "./WhyChooseUs";
import Banner from "./Banner";
import FeaturedTasks from "./FeaturedTasks";

const Home = () => {
  return (
    <div>
      <Banner />

      {/* <FeaturedTasks /> */}

      <div className="bg-slate-50 dark:bg-slate-800 py-10">
        <div className="w-11/12 mx-auto">
          <FeaturedTasks />
        </div>
      </div>
      {/* Existing Hero Section here */}
      <HowItWorks />
      <WhyChooseUs />
      {/* Other sections like Featured Tasks, Testimonials, etc. */}
    </div>
  );
};

export default Home;
