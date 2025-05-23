import React from "react";
import HowItWorks from "./HowItWork";
import WhyChooseUs from "./WhyChooseUs";
import Banner from "./Banner";
import FeaturedTasks from "./FeaturedTasks";

const Home = () => {
  return (
      <div>

        <Banner />
        <FeaturedTasks></FeaturedTasks>
        {/* <FeaturedTasks /> */}
        {/* Existing Hero Section here */}
        <HowItWorks />
        <WhyChooseUs />
        {/* Other sections like Featured Tasks, Testimonials, etc. */}

      
      </div>
  );
};

export default Home;
