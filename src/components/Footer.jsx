import React from 'react';
import Logo from '../assets/Images/school-logo.png'
import { MapPin, Phone, Mail } from 'lucide-react';


const Footer = () => {
  return (
    <>
      <footer className='footer sm:footer-horizontal bg-base-200  text-base-content px-20 py-10'>
       
        <aside>
         <img src={Logo} alt="logo" className='h-24' />
          <p>
            Sri Skandaguru Vidhyalayam
            <br />
            We are dedicated to nurturing young minds 
          </p>
        </aside>
        <nav>
          <h6 className='footer-title'>Legal</h6>
          <a className='link link-hover'>Terms & Conditions</a>
          <a className='link link-hover'>Privacy Policy</a>
          <a className='link link-hover'>Refund Policy</a>
          
        </nav>
        <nav>
          <h6 className='footer-title'>Company</h6>
          <a className='link link-hover'>About us</a>
          <a className='link link-hover'>Contact</a>
          <a className='link link-hover'>History</a>
         
        </nav>
        <nav>
          <h6 className='footer-title'>Address</h6>
          <a className='link link-hover flex items-center text-md'><MapPin className='m-1' size={20} /> 123, xyz street, NYC city, USA - 5</a>
          <a className='link link-hover flex items-center text-md'><Phone className='m-1' size={20}/> +91 9876543210</a>
          <a className='link link-hover flex items-center text-md'><Mail className='m-1' size={20} />{' '} admin@mail.in</a>
        </nav>

      </footer>
    </>
  )
}

export default Footer
