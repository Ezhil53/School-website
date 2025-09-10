import React, {useState} from 'react';
import Logo from '../assets/Images/schoollogo.png'

const Navbar = () => {

  const [menuOpen, SetmenuOpen] = useState(false);

  const toggleMenu = ()=>{
    (!menuOpen) ? SetmenuOpen(true) : SetmenuOpen(false);
  }

  return (
    <>
      <nav className=' fixed bg-white shadow-lg z-10 w-full md:px-20'>
        <div className='max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4'>
          <a
            href='#'
            className='flex items-center space-x-3 rtl:space-x-reverse '
          >
            <img src={Logo} alt="Logo" className='h-16 ' />
            {/* <h1 className='font-bold text-2xl'>Sri Skandaguru Vidhyalayam</h1> */}
          </a>
          <button
            data-collapse-toggle='navbar-default'
            type='button'
            className='inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200'
            aria-controls='navbar-default'
            aria-expanded={menuOpen}
            onClick={toggleMenu}
          >
            <span className='sr-only'>Open main menu</span>
            <svg
              className='w-5 h-5'
              aria-hidden='true'
              xmlns='http://www.w3.org/2000/svg'
              fill='none'
              viewBox='0 0 17 14'
            >
              <path
                stroke='currentColor'
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M1 1h15M1 7h15M1 13h15'
              />
            </svg>
          </button>
          <div className={`${menuOpen ? '' : 'hidden'} w-full md:block md:w-auto`} id='navbar-default'>
            <ul className='font-medium flex flex-col items-center p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white '>
              <li>
                <a
                  href='#'
                  className='block py-1 px-3 text-white bg-yellow-500 rounded-sm md:bg-transparent font-bold md:text-yellow-500 '
                  aria-current='page'
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href='#about'
                  className='block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-yellow-700 md:p-0 '
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href='#history'
                  className='block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-yellow-700 md:p-0'
                >
                  History
                </a>
              </li>
              <li>
                <a
                  href='#gallery'
                  className='block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-yellow-700 md:p-0 '
                >
                 Gallery 
                </a>
              </li>
              <li>
                <a
                  href='#'
                  className='block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-yellow-700 md:p-0 '
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar
