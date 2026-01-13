"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

// Ensure these paths match your project structure
import HomePage1 from "@/components/selections/sliders/HomePage1";
import HomePage2 from "@/components/selections/sliders/HomePage2";
import HomePage3 from "@/components/selections/sliders/HomePage3";

export default function HeroSlider() {
  return (
    <div
      className="
        relative
        w-full h-auto
        
      "
    >
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{
          delay: 2500, // Increased delay for better readability
          pauseOnMouseEnter: true,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        loop
        spaceBetween={0}
        slidesPerView={1}
        className=" w-full"
      >
        {/* 
          Pass h-full to slides so the inner component 
          can use flex centering relative to the viewport 
        */}
        <SwiperSlide >
          <HomePage1 />
        </SwiperSlide>

        <SwiperSlide >
          <HomePage2 />
        </SwiperSlide>

        <SwiperSlide >
          <HomePage3 />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}