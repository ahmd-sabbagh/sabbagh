import { bg } from "@/assets";
import About from "@/components/about/About";
import Hero from "@/components/hero/HeroSection";
import React from "react";

const HomePage = () => {
  return (
    <section
      className="min-h-screen bg-cover bg-center md:py-10 lg:py-20 flex justify-center items-center relative"
      style={{ backgroundImage: `url(${bg.src})` }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className=" bg-[#1a1a1a] min-h-full md:rounded-4xl">
        {/* <Hero />
        <About /> */}
      </div>
    </section>
  );
};

export default HomePage;
