import React from "react";
import Slider from "./Slider";
import Popup from "./Popup";

const Program = () => {
  return (
    <section className="bg-gray-light dark:bg-bg-color-dark py-16 md:py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <Popup />
        <div className="mt-10 md:mt-10 lg:mt-10 mb-auto">
          <Slider />
        </div>
      </div>
    </section>
  );
  
};

export default Program;
