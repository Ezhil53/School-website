import React from 'react'
import Light from '../assets/Images/shapes/light.png'

const History = () => {
  return (
    <>
    {/* bg-gradient-to-r from-[#BC8A17] via-[#ffde39] to-[#BC8A17] */}
      <section id='history' className='pt-10 relative'>
        {/* Main Content */}
        <div className='max-w-8xl md:max-w-7xl mx-auto px-4 py-20'>
          {/* History Section */}
          <div className='bg-white rounded-3xl md:p-12 p-8  relative overflow-hidden'>
            <div className='absolute inset-0'></div>
            <div className='relative z-5'>
              <div className='flex gap-12 items-center'>
                <div className=''>
                  <h3 className='text-3xl  font-bold mb-6 bg-gradient-to-r from-[#BC8A17] via-[#ffde39] to-[#BC8A17] bg-clip-text text-transparent'>Our History
                     <div className='w-30 h-1 bg-yellow-900  my-3 rounded-full'></div>
                  </h3>
                  <p className='text-black text-lg leading-relaxed mb-6'>
                    Founded in 1998, Westfield Academy has been at the forefront
                    of educational innovation for over two decades. What began
                    as a small community school has grown into a prestigious
                    institution known for academic excellence and holistic
                    development.
                  </p>
                  <p className='text-black text-lg  leading-relaxed mb-8'>
                    Our journey has been marked by continuous growth, adaptation
                    to modern educational needs, and an unwavering commitment to
                    preparing students for success in an ever-changing world.
                  </p>
                  <div className='flex justify-end  space-x-4'>
                    <div className='px-6 py-3 bg-yellow-400/20 rounded-full backdrop-blur-sm hover:bg-yellow-600/30 transition-colors duration-300 cursor-pointer'>
                      <span className='font-semibold'>Est. 1998</span>
                    </div>
                    <div className='px-6 py-3 bg-yellow-400/20 rounded-full backdrop-blur-sm hover:bg-yellow-600/30 transition-colors duration-300 cursor-pointer'>
                      <span className='font-semibold'>25+ Years</span>
                    </div>
                  </div>
                </div>
                
              </div>
            </div>
          </div>
        </div>
        <div className='absolute top-20 right-30 z-0 hidden lg:block w-48 h-32    '>
          <img  src={Light} alt='shape' />
        </div>
      </section>
    </>
  )
}

export default History
