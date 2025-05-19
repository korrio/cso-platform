"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

const images = [
  "/slides/slide250519.webp",
  "/slides/slide1.jpg",
  "/slides/slide2.jpg",
  "/slides/slide3.jpg",
  "/slides/slide4.jpg",
];

const Slider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="relative w-full h-[500px] mx-auto overflow-hidden">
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
      <button
        onClick={prevSlide}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-gray-800 text-white rounded-full shadow-md w-10 h-10"
      >
        ❮
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-800 text-white rounded-full shadow-md w-10 h-10"
      >
        ❯
      </button>
      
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

      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute bottom-10 right-10 bg-gray-800 text-white px-4 py-2 rounded-full shadow-md"
      >
        {isPlaying ? "Pause" : "Play"}
      </button>
    </div>
  );
};

export default Slider;
