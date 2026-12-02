import React from 'react';
import { Link } from 'react-router-dom';

const SpeakWithUs = () => {
  return (
    <section id="speak-with-us" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Speak With Us CTA Banner */}
        <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl text-center lg:text-left space-y-3">
            <span className="inline-block bg-amber-500/15 border border-amber-400/30 text-amber-400 text-xs font-semibold px-3.5 py-1 rounded-full uppercase tracking-wider">
              Speak With Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight">
              Planning a move? Let&apos;s talk today.
            </h2>
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
              Speak directly with our Loughborough team for fast pricing, availability, and tailored removal advice.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto flex-shrink-0">
            <a
              href="tel:07920021955"
              className="bg-amber-500 text-slate-950 font-bold px-7 py-3.5 rounded-xl hover:bg-amber-400 transition text-center shadow-md"
            >
              📞 Call 07920021955
            </a>
            <Link
              to="/contact"
              className="bg-slate-900 text-white border border-slate-700 font-semibold px-7 py-3.5 rounded-xl hover:border-amber-400 hover:text-amber-400 transition text-center"
            >
              Request Free Quote
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SpeakWithUs;
