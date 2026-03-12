import React from 'react'
import logo from '../../../assets/logo.png'

const Logo = () => {
  return (
    <div className='flex items-end'>
      <img className="mb-1" src={logo} alt="Logo" />
      <p className='text-3xl -ml-2 font-extrabold '>ORSyeed</p>
    </div>
  )
}

export default Logo
