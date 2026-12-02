import React from 'react';
import { Link } from 'react-router-dom';

const WhatWeOfferForHome = () => {
  const offers = [
    {
      title: 'House Removals',
      description:
        'Trusted experts in home and office furniture collection and timely delivery.',
      image:
        'houseRemoval.png',
      alt: 'Movers carrying boxes into a moving truck',
    },
    {
      title: 'Office Relocation',
      description:
        'Seamless moves that minimize downtime and keep your business running smoothly.',
      image:
        'relocate.png',
      alt: 'Office workspace relocation',
    },
    {
      title: 'Man & Van Services',
      description:
        'Flexible transport solutions for small or large moves at short notice.',
      image:
        'manVanServices.png',
      alt: 'Moving van loaded with cardboard boxes',
    },
    {
      title: 'Furniture and Delivery',
      description:"Reliable pick-up and drop-off of furniture handled with care and efficiency",
      image:
        'furnitureDel.png',
      alt: 'Furniture delivery',
    },
    {
      title: 'Sameday or Booked',
      description:
        'Urgent or planned moves delivered ontime every time',
      image:
        'clockimg.png',
      alt: 'Fast Delivery',
    },
    {
      title: 'Local & National',
      description: `Wherever you're headed in the UK, we ready to get you there.Trusted experts in home and office furniture collection and timely delivery`,
      image:
        'localandnational.png',
      alt: 'Movers carrying boxes into a moving truck',
    },
    
    
  ];

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="max-w-xl mb-12">
            <h1 className='text-4xl'>What we offer at </h1><br />
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-[#1D70D5] tracking-tight">
            Fokoremovals
          </h2>
          <p className="mt-4 text-gray-500 text-base sm:text-lg leading-relaxed">
            Trusted experts in home and office relocations, furniture collection and timely delivery
          </p>
        </div>

        {/* 3-Column Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition overflow-hidden flex flex-col"
            >
              {/* Card Image */}
              <div className="h-64 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Card Text Content */}
              <div className="p-6 flex-grow">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom-Right "See All What We Offer" Link */}
        <div className="mt-8 flex justify-end">
          <Link
            to="/services"
            className="inline-flex items-center text-sm font-semibold text-[#1D70D5] hover:underline"
          >
            See All What We Offer &rarr;
          </Link>
        </div>

      </div>
    </section>
  );
};

export default WhatWeOfferForHome;
