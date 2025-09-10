import React, { useState } from 'react'
import {
  ChevronDown,
  School,
  Users,
  BookOpen,
  Calendar,
  MapPin,
  Phone
} from 'lucide-react'
import FaqShape from '../assets/Images/shapes/faq.svg'
import Feather from '../assets/Images/shapes/feather.svg'

const Faq = () => {
  const [openItems, setOpenItems] = useState(new Set())

  const toggleItem = index => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index)
    } else {
      newOpenItems.add(index)
    }
    setOpenItems(newOpenItems)
  }

  const faqData = [
    {
      question: 'What grades will be available in the first year of operation?',
      answer:
        'In our inaugural year (2026-27), we will be offering admissions from Nursery to Class 8. Classes 9 and 10 will be introduced progressively in subsequent years as our foundation students advance.'
    },

    {
      question: 'What are the school timings?',
      answer:
        'Regular school hours are from 8:00 AM to 2:30 PM for primary classes and 8:00 AM to 3:00 PM for middle school. Extended care facilities are available until 6:00 PM for working parents.'
    },

    {
      question: 'What facilities will be available from day one?',
      answer:
        'Our campus will feature smart classrooms, well-equipped laboratories, library, computer lab, playground, cafeteria, medical room, and dedicated spaces for arts and music. All classrooms are air-conditioned with modern teaching aids.'
    },
    {
      question: 'Do you provide transportation?',
      answer:
        'Yes, we will provide safe and comfortable bus transportation covering major areas of the city. GPS-enabled buses with trained drivers and attendants ensure student safety. Route details will be shared closer to the admission date.'
    }
  ]

  return (
    <div className='min-h-screen relative'>
      {/* Header Section */}
      <div className='relative overflow-hidden '>
        <div className='relative md:flex justify-between max-w-6xl mx-auto px-6 text-center'>
          <h1 className='flex text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#BC8A17] via-[#ffde39] to-[#BC8A17] bg-clip-text text-transparent mb-4 leading-tight'>
            Frequently Asked Questions
          </h1>
          <div className='flex items-center gap-3 w-fit bg-yellow-200 rounded-full px-6 py-2 mb-4'>
            <School className='w-6 h-6 text-yellow-800' />
            <span className='text-yellow-800 font-medium'>
              CBSE Affiliated School
            </span>
          </div>
        </div>
      </div>

      {/* FAQ Content */}
      <div className='max-w-5xl mx-auto px-6 py-10'>
        <div className='space-y-4'>
          {faqData.map((item, index) => {
            const isOpen = openItems.has(index)

            return (
              <div
                key={index}
                className='group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100'
              >
                <button
                  onClick={() => toggleItem(index)}
                  className='w-full text-left p-6 '
                >
                  <div className='flex items-center justify-between'>
                    <h3 className='text-lg font-semibold text-gray-800 group-hover:text-yellow-600 transition-colors duration-200 pr-4'>
                      {item.question}
                    </h3>
                    <div
                      className={`flex-shrink-0 transform transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      <ChevronDown className='w-6 h-6 text-gray-400 group-hover:text-yellow-500' />
                    </div>
                  </div>
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className='px-6 pb-6'>
                    <div className='h-px bg-gradient-to-r from-blue-200 to-purple-200 mb-4'></div>
                    <p className='text-gray-600 leading-relaxed'>
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Contact Section */}
        <div className='mt-20 bg-gradient-to-r from-[#BC8A17] via-[#ffde39] to-[#BC8A17] rounded-3xl p-6 text-center text-black/70 relative overflow-hidden'>
          <div className='absolute inset-0 bg-black/10 rounded-3xl'></div>
          <div className='relative'>
            <h3 className='text-3xl font-bold mb-4'>Still Have Questions?</h3>
            <p className='text-lg mb-8 text-yellow-100'>
              Our admissions team is here to help you with any additional
              queries
            </p>

            <div className='flex flex-wrap justify-center gap-6 mb-4'>
              <a className='flex items-center gap-3 border-1 bg-white/50 backdrop-blur-sm rounded-full px-6 py-3'>
                <Phone className='w-5 h-5' />
                <span>+91 98765 43210</span>
              </a>
              <a className='flex items-center gap-3 border-1 bg-white/50 backdrop-blur-sm rounded-full px-6 py-3'>
                <MapPin className='w-5 h-5' />
                <span>Visit Our Campus</span>
              </a>
            </div>
          </div>

          {/* Background decoration */}
          <div className='absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-2xl'></div>
          <div className='absolute -bottom-10 -left-10 w-32 h-32 bg-purple-300/10 rounded-full blur-2xl'></div>
        </div>
      </div>
      <div className='absolute top-20 left-20 z-0 hidden lg:block w-48 h-48 animate-float  '>
        <img src={FaqShape} alt='shape' />
      </div>
      <div className='absolute bottom-70 right-0 z-0 hidden lg:block w-48 h-32 animate-float    '>
        <img src={Feather} alt='shape' />
      </div>
    </div>
  )
}

export default Faq
