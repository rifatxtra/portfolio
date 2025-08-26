import Footer from '@/Components/Footer'
import Navbar from '@/Components/Navbar'
import React from 'react'

export default function PublicLayout({ children }) {
  return (
    <div className='bg-[#121824] text-white min-h-screen w-full'>
        <Navbar/>
        <div className='w-full mx-auto px-4 overflow-hidden'>
            {children}
        </div>
        <Footer/>
    </div>
  )
}
