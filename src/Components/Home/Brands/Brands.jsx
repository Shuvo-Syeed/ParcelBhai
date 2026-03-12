import React from 'react';
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';
import amazon from "../../../assets/amazon.png";
import casio from "../../../assets/casio.png";
import moonstar from "../../../assets/moonstar.png";
import randstad from "../../../assets/randstad.png";
import star from "../../../assets/star.png";
import start_people from "../../../assets/start_people.png";
import { Autoplay } from 'swiper/modules';

const brandLogos = [amazon,  casio, moonstar, randstad, star, start_people];

const Brands = () => {
    return (
        <div>
         <h2 className='text-2xl bg-lime-200 font-bold text-center mb-4'>Trusted by Leading Brands</h2>                                  
        <Swiper
            loop={true}
            slidesPerView={3}
            centeredSlides={true}
            spaceBetween={30}
            grabCursor={true}
            modules={[Autoplay]}
            autoplay={{
                delay: 600,
                disableOnInteraction: false,
            }}
            
        >
           
            {brandLogos.map((logo, index) => (
          <SwiperSlide key={index}>
           <div className="flex justify-center items-center p-6 
 backdrop-blur-lg border border-white/10 
shadow-xl hover:scale-110 hover:shadow-3xl 
transition-all duration-300">
              <img
                src={logo}
                alt="brand"
                className="h-8 mx-24r"
              />
            </div>
          </SwiperSlide>
        ))}
        </Swiper>
        </div>
    );
};

export default Brands;