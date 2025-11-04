import React from 'react'


export const OurStory = () => {
  return (
    <div className="relative my-10 overflow-hidden min-h-[550px] sm:min-h-[650px] flex flex-col justify-start items-center duration-200">

  <h1 data-aos="fade-up" className="text-3xl font-bold my-10">
    Our Story
  </h1>

  <div className="container pb-8 sm:pb-0 mt-10 ">
    
    <div className="flex flex-col sm:flex-row justify-center items-center text-center sm:text-left gap-8">
      <div className="relative z-10 max-w-[310px]">
        <h1 
          className="text-3xl sm:text-9xl lg:text-7xl font-bold text-green-500"
          data-aos="zoom-out"
          data-aos-duration="500"
          data-aos-once="true"
        >
          WE ARE 4TH GEN FARMERS
        </h1>
      </div>

      <div className="relative z-10 max-w-[280px]"
        data-aos="zoom-in"
        data-aos-once="true">
        <p 
          className="text-xl"
          data-aos="fade-up"
          data-aos-duration="500"
          data-aos-delay="100"
        >
         We, the farmers, proudly serving our people with a mission to bring ethically, traditionally and organic produced food to your table, and our purpose is to improve the lives of farmers, people, animals and the planet through food. Join us in this sacred journey.
        </p>
      </div>
    </div>
  </div>
</div>


  );
  
}
