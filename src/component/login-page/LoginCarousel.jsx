import { useEffect, useState } from "react";
import CarouselSlide from "./CarouselSlide";
export default function LoginCarousel() {
  const slides = ["slide1", "slide2", "slide3"];
  const [currentIndex, setCurrentIndex] = useState(0);
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setCurrentIndex((prevIdx) => (prevIdx + 1) % slides.length);
  //     window.location.hash = slides[currentIndex];
  //   }, 5000);
  //   return () => clearInterval(interval);
  // }, [currentIndex]);
  return (
    <div className="w-5/8">
      <div className="carousel w-full h-full">
        <CarouselSlide
          id={"slide1"}
          src={"https://img.daisyui.com/images/stock/photo-1414694762283-acccc27bca85.webp"}
          leftRef={"#slide3"}
          rightRef={"#slide2"}
        />
        <CarouselSlide
          id={"slide2"}
          src={"https://img.daisyui.com/images/stock/photo-1665553365602-b2fb8e5d1707.webp"}
          leftRef={"#slide1"}
          rightRef={"#slide3"}
        />
        <CarouselSlide
          id={"slide3"}
          src={"https://img.daisyui.com/images/stock/photo-1609621838510-5ad474b7d25d.webp"}
          leftRef={"#slide2"}
          rightRef={"#slide1"}
        />
      </div>
    </div>
  );
}
