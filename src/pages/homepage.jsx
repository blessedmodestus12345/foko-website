import React from 'react'
import WhatWeOfferForHome from '../components/offer1'
import Hero  from '../components/hero';

const Homepage = () => {
  return (
    <div>
        <Hero />
        <WhatWeOfferForHome />
        <div className='flex'>
            <img src="houseRemoval.png" alt="" />
            <img src="relocate" alt="" />
            <img src="public/manVanServices.png" alt="" />
        </div>

    </div>
  )
}

export default Homepage