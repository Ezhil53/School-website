import React, { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Rocket from '../assets/Images/shapes/paper-rocket.png'
import Star from '../assets/Images/shapes/scale.svg'

import {
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MapPin,
  Users,
  Clock
} from 'lucide-react'
import Marquee from 'react-fast-marquee'

const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Simulated gallery data with placeholder images
  const galleryData = [
    {
      id: 1,
      title: 'Modern Smart Classrooms',
      image:
        'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=600&fit=crop',
      description: 'Interactive digital boards and comfortable seating'
    },
    {
      id: 2,
      title: 'State-of-the-Art Science Lab',
      image:
        'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=600&fit=crop',
      description: 'Fully equipped chemistry and physics laboratories'
    },
    {
      id: 3,
      title: 'Expansive Sports Ground',
      image:
        'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=600&fit=crop',
      description: 'Multi-purpose ground for football, cricket and athletics'
    },
    {
      id: 4,
      title: 'Digital Library & Reading Hall',
      image:
        'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop',
      description: 'Vast collection of books and digital resources'
    },

    {
      id: 5,
      title: 'Creative Art Studio',
      image:
        'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=600&fit=crop',
      description: 'Inspiring space for creativity and artistic expression'
    },

    {
      id: 6,
      title: 'Cafeteria & Dining Area',
      image:
        'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&h=600&fit=crop',
      description: 'Hygienic food preparation and comfortable dining'
    },
    {
      id: 7,
      title: 'Music & Dance Studio',
      image:
        'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
      description: 'Professional studio for music and dance programs'
    },
    {
      id: 8,
      title: 'Swimming Pool Complex',
      image:
        'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop',
      description: 'Olympic-size pool with safety equipment'
    },
    {
      id: 9,
      title: 'Medical Room & Health Center',
      image:
        'https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=800&h=600&fit=crop',
      description: 'Full-time nurse and medical emergency facilities'
    },

    {
      id: 10,
      title: 'Beautiful Campus Gardens',
      image:
        'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop',
      description: 'Lush green spaces for outdoor learning and relaxation'
    }
  ]

  const openLightbox = index => {
    setCurrentImageIndex(index)
    setLightboxOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    document.body.style.overflow = 'unset'
  }

  const nextImage = () => {
    setCurrentImageIndex(prev => (prev + 1) % galleryData.length)
  }

  const prevImage = () => {
    setCurrentImageIndex(
      prev => (prev - 1 + galleryData.length) % galleryData.length
    )
  }
  // bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50
  return (
    <section id='gallery' className='pt-20'>
      <div className='min-h-screen relative bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 mb-20'>
        {/* Header Section */}
        <div className='relative overflow-hidden py-10'>
          <div className='relative max-w-7xl mx-auto px-6 text-center'>
            <h1 className='text-3xl md:text-4xl mb-6 font-bold bg-gradient-to-r from-[#BC8A17] via-[#ffde39] to-[#BC8A17] bg-clip-text text-transparent  leading-tight'>
              Our Campus Tour
            </h1>
            <p className='text-lg text-black/50 max-w-3xl mx-auto leading-relaxed'>
              Take a virtual tour of our state-of-the-art facilities designed to
              nurture young minds and create an inspiring learning environment.
            </p>
          </div>
        </div>

        <div className='max-w-7xl mx-auto px-6 py-10'>
          <Marquee className='flex gap-8' pauseOnHover={true}>
            {' '}
            {/* Increased gap between images */}
            {galleryData.map((item, index) => (
              <div
                key={item.id}
                className='group cursor-pointer  mx-4' // Add horizontal margin for gap
                onClick={() => openLightbox(index)}
                style={{ minWidth: 260, maxWidth: 260 }} // Ensures uniform size and spacing
              >
                <div className='relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500'>
                  {/* Image Container */}
                  <div className='relative aspect-square w-full h-64 overflow-hidden'>
                    <img
                      src={item.image}
                      alt={item.title}
                      className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110'
                    />
                    <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                    <div className='absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                      <div className='bg-white/20 backdrop-blur-sm rounded-full p-4 transform scale-0 group-hover:scale-100 transition-transform duration-300'>
                        <Maximize2 className='w-6 h-6 text-white' />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Marquee>
        </div>

        {/* Lightbox Modal */}
        {lightboxOpen &&
          createPortal(
            <div className='fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4'>
              <div className='relative max-w-6xl max-h-screen w-full h-full flex items-center justify-center'>
                {/* Close Button */}
                <button
                  onClick={closeLightbox}
                  className='absolute top-6 right-6 z-10 bg-white/10 backdrop-blur-sm rounded-full p-3 hover:bg-white/20 transition-colors'
                >
                  <X className='w-6 h-6 text-white' />
                </button>

                {/* Navigation Buttons */}
                <button
                  onClick={prevImage}
                  className='absolute md:left-6 left-4 top-3/4 md:top-1/2 z-10 bg-white/10 backdrop-blur-sm rounded-full p-3 hover:bg-white/20 transition-colors'
                >
                  <ChevronLeft className='w-6 h-6 text-white' />
                </button>
                <button
                  onClick={nextImage}
                  className='absolute md:right-6 right-4 top-3/4 md:top-1/2  z-10 bg-white/10 backdrop-blur-sm rounded-full p-3 hover:bg-white/20 transition-colors'
                >
                  <ChevronRight className='w-6 h-6 text-white' />
                </button>

                {/* Main Image */}
                <div className='flex flex-col items-center justify-center h-full w-full max-w-4xl'>
                  <img
                    src={galleryData[currentImageIndex]?.image}
                    alt={galleryData[currentImageIndex]?.title}
                    className='max-w-full max-h-[70vh] object-contain rounded-2xl shadow-2xl'
                  />

                  {/* Image Info */}
                  <div className='mt-6 text-center'>
                    <h3 className='text-2xl font-bold text-white mb-2'>
                      {galleryData[currentImageIndex]?.title}
                    </h3>
                    <p className='text-gray-300 max-w-2xl'>
                      {galleryData[currentImageIndex]?.description}
                    </p>
                  </div>
                </div>

                {/* Image Counter */}
                <div className='absolute -bottom-1 left-1/2 transform -translate-x-1/2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2'>
                  <span className='text-white text-sm'>
                    {currentImageIndex + 1} of {galleryData.length}
                  </span>
                </div>
              </div>
            </div>,
            document.body
          )}

        <div className='absolute top-10 left-20 z-0 hidden lg:block w-32 h-32   opacity-70 '>
          <img src={Rocket} alt='shape' />
        </div>
        <div className='absolute top-20 right-20 z-0 hidden lg:block w-48 h-48 animate-float  '>
          <img src={Star} alt='shape' />
        </div>
      </div>
    </section>
  )
}

export default Gallery
