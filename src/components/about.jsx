import React from 'react';

const About = () => {
  return (
    <section id="about" className="w-full">
      {/* Top Dark Slate "About Us" Banner (Matches Nav & Hero) */}
      <div className="bg-slate-950 text-white py-16 sm:py-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          
          {/* Left Side: Heading & Description */}
          <div className="max-w-2xl">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-6 text-amber-400">
              About Us
            </h2>
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
              At Foko Removals, we&apos;re all about making your move smooth and stress-free. Whether it&apos;s a single item, full house, or office relocation — we&apos;ve got you covered with a friendly team, fair prices, and full insurance for peace of mind.
            </p>
          </div>

          {/* Right Side: Amber Tagline */}
          <div className="md:text-right flex-shrink-0">
            <span className="inline-block bg-amber-500/15 border border-amber-400/30 text-amber-400 text-sm font-semibold px-4 py-1.5 rounded-full">
              Reliable, Fast &amp; Timely
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
