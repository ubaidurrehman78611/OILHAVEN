import React from 'react'
import Image1 from "../assets/authenticity-removebg-preview.png"
import Image2 from "../assets/tradition-culture-removebg-preview.png"
import Image3 from "../assets/purpose-removebg-preview.png"
import Image4 from "../assets/brutal-honesty-removebg-preview.png"
import Slider from 'react-slick'

const BelieveData = [
    {
        name: "Authenticity ",
        description : "Serving authentic Punjabi traditional taste with purest food direct from farmers",
        aosDelay:"0",
        img: Image1,
    },
    {
        name: "Tradition ",
        description : "Let’s Preserve and celebrate the rich heritage of our Punjabi tradition.",
        aosDelay:"500",
        img: Image2,
    },
    {
        name: "Transparency ",
        description : "Serving organic food with complete transparency.",
        aosDelay:"1000",
        img: Image4,
    },
    {
        name: "Purpose ",
        description : "Committed to empower  farmers and serve traditional organic food and create healthy families.",
        aosDelay:"1500",
        img: Image3,
    },
]

export const Believe = () => {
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
          slidesToShow: 3, 
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  
  return (
    <div className='py-14 bg-slate-100 sm:min-h-[600px] sm:grid sm:place-items-center'>
      <div className='container'>
        <div className='pb-12'>
          <h1 className='text-3xl font-bold text-center sm:text-4xl'>
            Our Believe in
          </h1>
        </div>

        {/* On small screens, use the slider; on larger screens, use a grid */}
        <div className='block lg:hidden'>
          <Slider {...settings}>
            {
              BelieveData.map((data) => (
                <div key={data.name}
                  data-aos="fade-up" data-aos-delay={data.aosDelay}
                  className='card text-center group space-y-3 sm:space-y-6 p-4 
                    rounded-lg h-[320px] sm:h-[300px]'>

                  <div className='grid place-items-center'>
                    <img src={data.img} alt="" className="w-44 h-44" />
                  </div>

                  <h1 className='text-xl font-bold'>
                    {data.name}
                  </h1>
                  <p>
                    {data.description}
                  </p>

                </div>
              ))
            }
          </Slider>
        </div>

        {/* Show grid layout on larger screens */}
        <div className='hidden lg:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
          {
            BelieveData.map((data) => (
              <div key={data.name}
                data-aos="fade-up" data-aos-delay={data.aosDelay}
                className='card text-center group space-y-3 sm:space-y-6 p-4 
                  rounded-lg h-[320px] sm:h-[300px]'>

                <div className='grid place-items-center'>
                  <img src={data.img} alt="" className="w-44 h-44" />
                </div>

                <h1 className='text-xl font-bold'>
                  {data.name}
                </h1>
                <p>
                  {data.description}
                </p>

              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}
