import Image from "../assets/Image1.png"

const HomePage = () => {
  return (
    <div className="relative overflow-hidden min-h-[550px] sm:min-h-[650px] bg-gray-100 flex justify-center
    items-center duration-200">

      <div className="h-[700px] w-[700px] bg-gradient-to-r from-green-400 to-green-600 absolute -top-1/2 right-0 rounded-3xl rotate-45 -z-9">
      </div>

      <div className="container pb-8 sm:pb-0">
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <div className="flex flex-col relative z-10 justify-center gap-4 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold"
              data-aos = "zoom-out"
              data-aos-duration = "500"
              data-aos-once= "true">
                Lorem, ipsum dolor sit amet. 
              </h1>
              <p className="text-sm"
               data-aos = "fade-up"
               data-aos-duration = "500"
               data-aos-delay= "100">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi rerum, vitae id quam accusantium recusandae ullam voluptatum! Velit similique ex sequi consectetur quod assumenda cumque voluptatibus, aperiam fugit soluta praesentium!
                </p>

              <div  data-aos = "fade-up"
               data-aos-duration = "500"
               data-aos-delay= "300">
                <button className="bg-gradient-to-r from-green-400 to-green-600 hover:scale-105 duration-200 text-white py-2 px-4 rounded-full">
                  Order Now
                </button>
              </div>
            </div>

            <div className="order-1 sm:order-2">
              <div className="relative z-10"
              data-aos = "zoom-in"
              data-aos-once ="true">
                <img src={Image} alt=""
                className="w-[300px] h-[300px] sm:h-[450px] sm:w-[450px] sm:scale-125 object-contain mx-auto" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
