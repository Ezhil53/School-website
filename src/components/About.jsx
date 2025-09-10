import React from 'react'
import {
  GraduationCap,
  Users,
  Award,
  BookOpen,
  Globe,
  Heart,
  Target,
  Lightbulb
} from 'lucide-react'

import School from '../assets/Images/school.webp'
import Rocket from '../assets/Images/shapes/rocket.jpg'
import Bulb from '../assets/Images/shapes/bulb.png'

const About = () => {
  const stats = [
    { number: '2,500+', label: 'Students', icon: Users },
    { number: '150+', label: 'Faculty', icon: GraduationCap },
    { number: '25+', label: 'Years', icon: Award },
    { number: 'CBSE', label: 'Board', icon: Target }
  ]

  const values = [
    {
      icon: BookOpen,
      title: 'Academic Excellence',
      description:
        'Fostering critical thinking and lifelong learning through innovative curriculum and personalized attention.'
    },
    {
      icon: Heart,
      title: 'Character Development',
      description:
        'Building integrity, empathy, and leadership qualities that prepare students for meaningful lives.'
    },
    {
      icon: Globe,
      title: 'Global Perspective',
      description:
        'Cultivating cultural awareness and preparing students to thrive in an interconnected world.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation & Creativity',
      description:
        'Encouraging creative problem-solving and technological fluency for the future workforce.'
    }
  ]
  // bg-gradient-to-r from-[#BC8A17] via-[#ffde39] to-[#BC8A17]
  return (
    <div className='min-h-screen pt-30' id='about'>
      {/* Hero Section */}
      <div className='relative overflow-hidden bg-white text-black'>
        <div className='absolute inset-0 '></div>
        <div className='relative max-w-7xl mx-auto px-4 py-16'>
          <div className='text-center max-w-6xl mx-auto'>
            <h1 className='text-3xl md:text-5xl font-bold my-8 bg-gradient-to-r from-[#BC8A17] via-[#ffde39] to-[#BC8A17] bg-clip-text text-transparent'>
              About Our School
              <div className='w-42 h-1 bg-yellow-900 mx-auto my-3  rounded-full'></div>
            </h1>
            <div className='grid md:grid-cols-2 max-w-6xl my-20 gap-8 mx-auto'>
              <div className='max-w-4xl mx-auto'>
                <p className='text-xl text-black text-justify leading-relaxed mb-8'>
                  At Westfield Academy, we are dedicated to nurturing young
                  minds through a comprehensive educational experience that
                  combines academic rigor with character development. Our
                  commitment extends beyond the classroom, fostering creativity,
                  critical thinking, and global citizenship in every student.
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Consequuntur illo voluptates distinctio nam ab sed modi
                  facilis vel, nisi maiores consectetur quos iusto
                  exercitationem similique labore dolores, quisquam quas
                  ratione.
                </p>
              </div>

              <div className='p-4'>
                <img src={School} alt='School' className=' rounded-2xl' />
              </div>
            </div>
          </div>
        </div>
        {/* Floating Elements */}
        <div className='absolute top-40 right-20 w-30 h-30  animate-float'>
          <img src={Rocket} alt='rocket' />
        </div>
        <div className='absolute bottom-30 left-10 w-32 h-32  animate-pulse'>
        <img src={Bulb} alt="bulb" />
        </div>
      </div>

      {/* Stats Section */}
      <div className='relative -mt-16 max-w-6xl mx-auto px-4'>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <div
                key={index}
                className='bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 hover:scale-105 group'
              >
                <div className='md:grid md:grid-cols-2 flex flex-col items-center  text-center'>
                  <div className='w-14 h-14 bg-gradient-to-r from-yellow-200 to-yellow-600 rounded-full flex items-center justify-center  group-hover:rotate-12 transition-transform duration-300'>
                    <IconComponent className='w-7 h-7 text-white' />
                  </div>
                  <div>
                    <div className='text-3xl font-bold text-gray-800 mb-1'>
                      {stat.number}
                    </div>
                    <div className='text-gray-600 font-medium'>
                      {stat.label}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default About
