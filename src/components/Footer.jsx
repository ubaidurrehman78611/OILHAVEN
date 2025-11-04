import React from 'react';
import Image from '../assets/logo.png';

import { FaFacebook, FaInstagram, FaLinkedin, FaLocationArrow, FaMobileAlt } from 'react-icons/fa';
import Banner from '../assets/JET-BLACK.jpg';

const BannerImg = {
  backgroundImage: `url(${Banner})`,
  backgroundPosition: "bottom",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover", // Adjust size if needed
  width: "100%",
};

const FooterLinks = [
  { title: "Our Story", link: "/#" },
  { title: "Products", link: "/#" },
  { title: "Believe", link: "/#" },
  { title: "Reviews", link: "/#" },
];

const Footer = () => {
  return (
    <div style={BannerImg} className="text-white">
      <div className="container py-10">
        <div data-aos="zoom-in" className="grid md:grid-cols-3 gap-8">
          {/* Introductory Section */}
          <div className="py-8 px-4">
            <h1 className="sm:text-3xl text-xl font-bold sm:text-left text-center mb-3 flex items-center gap-3">
              <img src={Image} alt="" className="max-w-[50px]" />
              Anveshan
            </h1>
            <p className="text-left">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quasi maxime excepturi distinctio, perferendis rerum corporis hic quaerat? Ad nam veniam odit nobis magnam commodi ea asperiores fugiat mollitia, iusto exercitationem?
            </p>
          </div>

          {/* Important Links Section */}
          <div className="py-8 px-4">
            <h1 className="sm:text-xl text-xl font-bold sm:text-left text-center mb-3">
              Important Links
            </h1>
            <ul className="flex flex-col gap-3 text-center sm:text-left">
              {FooterLinks.map((link) => (
                <li className="text-left cursor-pointer hover:translate-x-1 duration-300 text-gray-200 hover:text-primary" key={link.title}>
                  <span>{link.title}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact/Social Media Section */}
          <div className="py-8 px-4">
            <div className="flex items-center gap-3 mb-6">
              <a href="#">
                <FaFacebook className="text-3xl" />
              </a>
              <a href="#">
                <FaInstagram className="text-3xl" />
              </a>
              <a href="#">
                <FaLinkedin className="text-3xl" />
              </a>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-3">
                <FaLocationArrow />
                <p>Lahore, Pakistan</p>
              </div>
              <div className="flex items-center gap-3">
                <FaMobileAlt />
                <p>+923091053203</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Footer;
