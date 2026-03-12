import React from 'react'
import Banner from './Banner/Banner'
import ServicesSection from './Services/ServicesSection'
import Brands from './Brands/Brands'
const Home = () => {
  return (
    <div className='mt-2'>
      <Banner></Banner>
      <ServicesSection/>
      <Brands></Brands>
    </div>
  )
}

export default Home
