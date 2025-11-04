import React from "react";
import Slider from "react-slick";
import Image from "../assets/Image1.png"

const Data = [
    {
        id: 1,
        name: "Victor",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed aperiam ea accusantium pariatur quisquam reiciendis vitae! Cumque, veniam, nisi sunt eos sequi nulla tenetur commodi impedit ratione enim beatae quae! ",
        img: Image,
    },
    {
        id: 1,
        name: "Victor",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed aperiam ea accusantium pariatur quisquam reiciendis vitae! Cumque, veniam, nisi sunt eos sequi nulla tenetur commodi impedit ratione enim beatae quae! ",
        img: "https://picsum.photos/101/101",
    },
    {
        id: 1,
        name: "Victor",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed aperiam ea accusantium pariatur quisquam reiciendis vitae! Cumque, veniam, nisi sunt eos sequi nulla tenetur commodi impedit ratione enim beatae quae! ",
        img:"https://picsum.photos/101/101",
    },
    {
        id: 1,
        name: "Victor",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed aperiam ea accusantium pariatur quisquam reiciendis vitae! Cumque, veniam, nisi sunt eos sequi nulla tenetur commodi impedit ratione enim beatae quae! ",
        img: "https://picsum.photos/101/101",
    }, 
    

];
const Testimonials = () => {

    var settings = {
        dots: true,
        arrows: false,
        infinite: true,
        speed: 500,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        cssEase: "linear",
        pauseOnHover: true,
        pauseOnFocus: true,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 3, // Adjust as needed
              slidesToScroll: 1,
              infinite: true,
            },
          },
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 2, // Adjust as needed
              slidesToScroll: 1,
              initialSlide: 2,
            },
          },
          {
            breakpoint: 640,
            settings: {
              slidesToShow: 1, // Adjust as needed
              slidesToScroll: 1,
            },
          },
        ],
      };
      

    return (
        <div className="py-10 mb-10">
            <div className="container">
                <div className="text-center mb-10 max-w-[600px] mx-auto">
                    
                    <h1 data-aos="fade-up" className="text-3xl font-bold py-3">
                    What are customer are saying
                    </h1>
                    <p data-aos="fade-up" className="text-xs text-black py-3">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed aperiam ea accusantium pariatur quisquam reiciendis vitae! Cumque, veniam, nisi sunt eos sequi nulla tenetur commodi impedit ratione enim beatae quae!
                    </p>
                </div>

            <div data-aos="zoom-in" className="flex flex-col">
                <Slider {...settings}>
                    {
                        Data.map((data)=>(
                            <div className="my-6">

                                <div key={data.id} 
                                className="flex bg-green-400/10 relative flex-col items-center gap-4 shadow-lg py-8 px-6 mx-4 rounded-xl">
                                
                                <div className="mb-4">
                                    <img src={data.img} alt="" 
                                    className="rounded-full w-20 h-20"/>
                                </div>

                                <div className="flex flex-col items-center gap-4">
                                    <div className="space-y-3">
                                    <h1 className="text-xl font-bold text-black/80">
                                    {data.name}
                                    </h1>
                                    <p className="text-xs text-gray-500">
                                        {data.text}
                                    </p>
                                   
                                    </div>         
                                </div>
                                <p className="text-black/20 text-9xl font-serif absolute top-0 right-0">
                                ,,
                                </p>
                            </div>
                            </div>   
                            
                        )) }
                        </Slider>

             

            </div>
            </div>
        </div>
    );

};

export default Testimonials;
