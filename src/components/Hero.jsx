import React from 'react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from '@/components/ui/carousel'

import Autoplay from 'embla-carousel-autoplay'
import B1 from '../assets/Images/banner-4.jpg'
import B2 from '../assets/Images/banner-5.jpg'
import B3 from '../assets/Images/banner-6.jpg'

const Hero = () => {
  return (
    <>
      <div className=' md:h-screen h-50 relative flex-col items-center justify-center pt-20'>
        <div>
          <Carousel
            plugins={[
              Autoplay({
                delay: 2000
              })
            ]}
            opts={{
              align: 'start',
              loop: true
            }}
          >
            <CarouselContent>
              <CarouselItem className='w-full'>
                <img src={B1} alt='Banner-1' className='object-cover' />
              </CarouselItem>

              <CarouselItem className='w-full'>
                <img src={B2} alt='Banner-2' />
              </CarouselItem>

              <CarouselItem className='w-full'>
                <img src={B3} alt='banner-3' />
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious className='absolute left-0 top-1/2' />
            <CarouselNext className='absolute right-0 top-1/2' />
          </Carousel>
        </div>
      </div>
    </>
  )
}

export default Hero
