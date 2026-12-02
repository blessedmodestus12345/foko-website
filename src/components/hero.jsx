import React, { useState, useEffect } from 'react';

const Hero = () => {
  // 1. List of background images (replace with your own local imports or URLs)
  const backgroundImages = [
    'relocate.png',
    'truck.png',
    'move.png',
  ];

  // 2. Track which image is currently active
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // 3. Automatically change image every 5 seconds (5000ms)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    // Clean up timer when component unmounts
    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', address: '', message: '' });
  };

  return (
    <section
      id="home"
      className="relative bg-slate-900 text-white py-16 sm:py-24 overflow-hidden"
    >
      {/* Background Image Slideshow */}
      {backgroundImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${image})` }}
        />
      ))}

      {/* Dark Overlay so text stays easy to read */}
      <div className="absolute inset-0 bg-slate-950/75 z-0" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-amber-500/20 border border-amber-400/40 text-amber-400 px-4 py-1.5 rounded-full text-sm font-semibold">
              <span>★</span>
              <span>Trusted By 100+</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Foko Removals –{' '}
              <span className="text-amber-400">Your Move, Our Mission</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-200 max-w-2xl leading-relaxed">
              Reliable man &amp; van and removal services, Based in Loughborough, serving across the UK.
            </p>

            {/* Direct Phone & Email Links */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4 sm:gap-8 text-base font-medium">
              <a
                href="tel:07920021955"
                className="inline-flex items-center space-x-3 text-white hover:text-amber-400 transition"
              >
                <span className="w-10 h-10 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                  📞
                </span>
                <span>07920021955</span>
              </a>

              <a
                href="mailto:info@fokoremovals.co.uk"
                className="inline-flex items-center space-x-3 text-white hover:text-amber-400 transition"
              >
                <span className="w-10 h-10 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                  ✉️
                </span>
                <span>info@fokoremovals.co.uk</span>
              </a>
            </div>

            {/* Optional Slide Indicator Dots */}
            <div className="flex space-x-2 pt-4">
              {backgroundImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  aria-label={`Slide ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    index === currentImageIndex
                      ? 'w-8 bg-amber-400'
                      : 'w-2.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Client Contact Form */}
          <div className="lg:col-span-5">
            <div className="bg-white text-gray-900 rounded-2xl p-6 sm:p-8 shadow-2xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Client Contact Form
              </h2>

              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto text-xl font-bold">
                    ✓
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Quote Request Sent!</h3>
                  <p className="text-sm text-gray-600">
                    Thank you for contacting Foko Removals. Our team will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-2 bg-amber-500 text-slate-950 px-5 py-2.5 rounded-lg font-semibold hover:bg-amber-400 transition"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="07900 000000"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <input
                      type="text"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Pickup / Delivery Address"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea
                      name="message"
                      rows="3"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your move..."
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-amber-500 text-slate-950 font-bold py-3 px-6 rounded-lg hover:bg-amber-400 transition shadow-md cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
