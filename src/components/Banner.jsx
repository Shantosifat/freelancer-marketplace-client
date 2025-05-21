import { useState, useEffect } from 'react';

const slides = [
  {
    title: "Find the Right Freelancer, Fast!",
    subtitle: "Post tasks, get bids, and hire with confidence.",
    image: "https://i.postimg.cc/C5sr3qFX/darran-shen-DHp-JPGD7-PQ0-unsplash.jpg",
  },
  {
    title: "Get Work Done on Your Terms",
    subtitle: "Flexible, secure, and reliable freelance services.",
    image: "https://i.postimg.cc/2SGb186Y/dylan-gillis-Kdeq-A3a-Tn-BY-unsplash.jpg",
  },
  {
    title: "Join a Growing Community",
    subtitle: "Thousands of tasks completed every week.",
    image: "https://i.postimg.cc/Y0mkvGWH/redd-francisco-5-U-28ojjgms-unsplash.jpg",
  },
];

const Banner = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleClick = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const { title, subtitle, image } = slides[index];

  return (
    <div
      className="relative w-full h-[300px] md:h-[450px] lg:h-[500px] overflow-hidden cursor-pointer"
      onClick={handleClick}
    >
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover brightness-75 transition-opacity duration-700"
      />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 text-white">
        <h1 className="text-3xl md:text-5xl font-bold mb-3">{title}</h1>
        <p className="text-md md:text-xl">{subtitle}</p>
        <span className="mt-4 text-xs text-gray-300"></span>
      </div>
    </div>
  );
};

export default Banner;





