"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

const images = [
  "/website-cover.jpg",
  "/slides/slide1.jpg",
  "/slides/slide2.jpg",
  "/slides/slide3.jpg",
  "/slides/slide4.jpg",
];

const Slider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

/*   const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  }; */

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[500px] mx-auto overflow-hidden">
      <div className="container max-w-[1042px] px-5 lg:px-0 absolute z-10 inset-0 flex flex-col justify-end mb-32">
        <div className="relative">
          <div className="text-black text-3xl lg:text-[40px] font-light  leading-[48px]">
            CSO PLATFORM
          </div>
          <div className="text-black text-4xl lg:text-[64px] font-bold  lg:leading-[76.80px]">
            A platform of communities and civil society organizations
          </div>
        </div>
      </div>
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((src, index) => (
          <div key={index} className="min-w-full h-[500px] relative">
            <Image
              src={src}
              alt={`Slide ${index + 1}`}
              layout="fill"
              className="grayscale-[0.5]"
              objectFit="cover"
            />
          </div>
        ))}
      </div>
      {/* Left Button */}
{/*       <button
        onClick={prevSlide}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full shadow-md"
      >
        ❮
      </button> */}

      {/* Right Button */}
{/*       <button
        onClick={nextSlide}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full shadow-md"
      >
        ❯
      </button> */}
      <div className="absolute bottom-4 flex justify-center w-full gap-2">
        {images.map((_, index) => (
          <span
            key={index}
            className={`h-3 w-3 rounded-full ${
              index === currentIndex ? "bg-white" : "bg-gray-500"
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Slider;
