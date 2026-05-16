import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import { ChevronRight } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import './Hero.css';

const Hero = () => {
  const slides = [
    {
      id: 1,
      bg: '/hero-bg.png',
      title: 'Digital Transformation Journey',
      subtitle: 'Unlock true potential with our powerful Cloud and AI solutions tailored for your enterprise.',
    },
    {
      id: 2,
      bg: '/about-image.png',
      title: 'Accelerate Your Growth',
      subtitle: 'Streamline operations using Microsoft Dynamics 365. End-to-end implementation and consulting.',
    },
    {
      id: 3,
      bg: '/service-tech.png',
      title: 'Global ERP Rollouts',
      subtitle: 'We provide seamless migration and secure data strategies for robust infrastructure modernization.',
    },
    {
      id: 4,
      bg: '/bc-365.png',
      title: 'Global ERP Rollouts',
      subtitle: 'We provide seamless migration and secure data strategies for robust infrastructure modernization.',
    },
     {
      id: 5,
      bg: '/bc-mobile-365.png',
      title: 'Global ERP Rollouts',
      subtitle: 'We provide seamless migration and secure data strategies for robust infrastructure modernization.',
    },
     {
      id: 6,
      bg: '/hms.png',
      title: 'Global ERP Rollouts',
      subtitle: 'We provide seamless migration and secure data strategies for robust infrastructure modernization.',
    }
  ];

  return (
    <section className="hero-section">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        speed={1000}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={true}
        loop={true}
        className="hero-swiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div 
              className="slide-inner" 
              style={{ backgroundImage: `url(${slide.bg})` }}
            >
              <div className="slide-overlay"></div>
              <div className="container slide-content">
                <div className="content-wrapper animate-fade-in">
                  <h1>{slide.title}</h1>
                  <p>{slide.subtitle}</p>
                  <a href="#" className="hero-btn">
                    Know More <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;
