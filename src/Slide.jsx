import { useEffect, useState } from "react";

export default function Slide() {
  const images = [
    "https://picsum.photos/id/1015/800/400",
    "https://picsum.photos/id/1016/800/400",
    "https://picsum.photos/id/1018/800/400",
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(timer); // cleanup
  }, []);

  return (
    <div className="w-full max-w-xl mx-auto mt-10">
      <img
        src={images[current]}
        alt="slide"
        className="w-full h-64 object-cover rounded-xl"
      />

      <p className="text-center mt-3 text-lg font-bold">
        Slide {current + 1} / {images.length}
      </p>
    </div>
  );
}