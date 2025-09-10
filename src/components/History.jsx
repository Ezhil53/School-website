import React from 'react'
import { GraduationCap } from 'lucide-react'

const History = () => {
  return (
    <>
    {/* bg-gradient-to-r from-[#BC8A17] via-[#ffde39] to-[#BC8A17] */}
      <section id='history' className='pt-20'>
        {/* Main Content */}
        <div className='max-w-7xl mx-auto px-4 py-20'>
          {/* History Section */}
          <div className='bg-white rounded-3xl p-12  relative overflow-hidden'>
            <div className='absolute inset-0'></div>
            <div className='relative z-5'>
              <div className='grid lg:grid-cols-3 gap-12 items-center'>
                <div className='col-span-2'>
                  <h3 className='text-3xl  font-bold mb-6 bg-gradient-to-r from-[#BC8A17] via-[#ffde39] to-[#BC8A17] bg-clip-text text-transparent'>Our Rich History
                     <div className='w-42 h-1 bg-yellow-900  my-3 rounded-full'></div>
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
                  <div className='flex space-x-4'>
                    <div className='px-6 py-3 bg-yellow-400/20 rounded-full backdrop-blur-sm hover:bg-yellow-600/30 transition-colors duration-300 cursor-pointer'>
                      <span className='font-semibold'>Est. 1998</span>
                    </div>
                    <div className='px-6 py-3 bg-yellow-400/20 rounded-full backdrop-blur-sm hover:bg-yellow-600/30 transition-colors duration-300 cursor-pointer'>
                      <span className='font-semibold'>25+ Years</span>
                    </div>
                  </div>
                </div>
                <div className='relative '>
                  <div className='w-full h-80 bg-white/20 rounded-2xl backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors duration-300'>
                    <GraduationCap className='w-60 h-60 text-yellow-400/40' />
                  </div>
                  {/* Floating decorative elements */}
                  <div className='absolute -top-4 -right-4 w-12 h-12 bg-blue-400/30 rounded-full animate-pulse'></div>
                  <div className='absolute -bottom-4 -left-4 w-8 h-8 bg-indigo-400/40 rounded-full animate-bounce'></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default History
