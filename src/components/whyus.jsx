import React from 'react';

const WhyUs = () => {
  return (
    <section id="why-us" className="bg-white pb-20 pt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className='text-4xl font-sansarif'>Why choose <br /><span className='text-slate-500'>Fokoremovals</span></h1>
        
        {/* Top Row: 3-Column Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          
          {/* Card 1: Fully Insured Goods in Transit */}
          <div className="flex flex-col border border-gray-200 rounded-2xl p-5 shadow-sm">
            <div className="h-64 w-full rounded-xl overflow-hidden bg-slate-50 flex items-center justify-center">
              <img
                src="truck.png"
                alt="Fully Insured Goods in Transit"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pt-5">
              <h3 className="text-lg font-serif font-bold text-slate-950 mb-1.5">
                Fully Insured Goods in Transit
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Enjoy complete peace of mind knowing your items are protected throughout the move.
              </p>
            </div>
          </div>

          {/* Card 2: Professional, Polite, and Punctual */}
          <div className="flex flex-col border border-gray-200 rounded-2xl p-5 shadow-sm">
            <div className="h-64 w-full rounded-xl overflow-hidden bg-slate-50 flex items-center justify-center">
              <img
                src="courier.png"
                alt="Professional, Polite, and Punctual"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pt-5">
              <h3 className="text-lg font-serif font-bold text-slate-950 mb-1.5">
                Professional, Polite, and Punctual
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Our experienced team delivers a courteous, timely, and hassle-free service every time.
              </p>
            </div>
          </div>

          {/* Card 3: Affordable and Flexible Options */}
          <div className="flex flex-col border border-gray-200 rounded-2xl p-5 shadow-sm">
            <div className="h-64 bg-slate-50 border border-gray-100 rounded-xl p-4 flex flex-col justify-center space-y-3 overflow-hidden">
              
              {/* Booking Card 1 */}
              <div className="bg-white border border-gray-100 rounded-xl p-3 shadow-sm flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-slate-950 text-amber-400 flex items-center justify-center font-bold text-xs">
                    OR
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Office Relocations</p>
                    <p className="text-[11px] text-gray-500">📍 Hathern</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full">
                  Premium
                </span>
              </div>

              <p className="text-[11px] font-medium text-gray-400 px-1">Last week</p>

              {/* Booking Card 2 */}
              <div className="bg-white border border-gray-100 rounded-xl p-3 shadow-sm flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-xs">
                    PK
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Packing</p>
                    <p className="text-[11px] text-gray-500">📍 Barrow upon Soar</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full">
                  Premium
                </span>
              </div>

            </div>
            <div className="pt-5">
              <h3 className="text-lg font-serif font-bold text-slate-950 mb-1.5">
                Affordable and Flexible Options
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Choose a plan that fits your schedule and budget without compromising on quality
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Row: 2-Column Wide Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 items-stretch">
          
          {/* Bottom Card 1: Your Belongings Handled with Care */}
          <div className="flex flex-col border border-gray-200 rounded-2xl p-5 shadow-sm">
            <div className="h-64 sm:h-72 w-full rounded-xl overflow-hidden bg-slate-50">
              <img
                src="Shop.png"
                alt="Your Belongings Handled with Care"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pt-5">
              <h3 className="text-lg font-serif font-bold text-slate-950 mb-1.5">
                Your Belongings Handled with Care
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                We treat your possessions as if they were our own, ensuring safe transport at every stage.
              </p>
            </div>
          </div>

          {/* Bottom Card 2: Based in Loughborough, Operating UK-Wide */}
                    {/* Bottom Card 2: Based in Loughborough, Operating UK-Wide */}
          <div className="flex flex-col border border-gray-200 rounded-2xl p-5 shadow-sm">
            <div className="h-64 sm:h-72 w-full rounded-xl overflow-hidden bg-slate-50">
              <img
                src="map.png"
                alt="Based in Loughborough, Operating UK-Wide"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pt-5">
              <h3 className="text-lg font-serif font-bold text-slate-950 mb-1.5">
                Based in Loughborough, Operating UK-Wide
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Local expertise with national reach wherever you&apos;re moving, we&apos;ve got you covered.
              </p>
            </div>
          </div>

          
        </div>

        </div>
         </section>
  );
};

export default WhyUs;
