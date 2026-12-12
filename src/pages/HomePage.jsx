import { useNavigate } from 'react-router-dom'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import Hero from '../features/home/components/Hero'
import Stats from '../features/home/components/Stats'
import { heroSlides } from '../features/home/data/homeData'

function HomePage() {
  const navigate = useNavigate()

  return (
    <>
      <Swiper
        className="home-swiper"
        modules={[Autoplay, Navigation, Pagination]}
        slidesPerView={1}
        loop
        speed={700}
        grabCursor
        autoplay={{
          delay: 4500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        navigation
        pagination={{ clickable: true }}
        aria-label="모먼트 커피 주요 소개"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.highlight}>
            <Hero
              slide={slide}
              onConsult={() => navigate('/consult')}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <Stats />
    </>
  )
}

export default HomePage
