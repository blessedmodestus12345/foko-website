import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', address: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', address: '', message: '' });
  };

  return (
    <section id="contact" className="bg-slate-900 text-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block bg-amber-500/15 border border-amber-400/30 text-amber-400 text-xs font-semibold px-3.5 py-1 rounded-full uppercase tracking-wider">
            Contact Foko Removals
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
            Get a Free Moving Quote
          </h2>
          <p className="mt-4 text-gray-300 text-base sm:text-lg">
            Based in Loughborough and serving across the UK. Reach out today for fast, reliable man &amp; van and removal services.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-8 space-y-6">
            <h3 className="text-2xl font-bold">Direct Contact</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Call, WhatsApp, or email us directly for urgent bookings or custom removal inquiries.
            </p>
            <div className="space-y-4 text-sm">
              <div className="flex items-center space-x-4">
                <span className="w-10 h-10 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold">📞</span>
                <div>
                  <p className="text-xs text-gray-400 uppercase">Phone / WhatsApp</p>
                  <a href="tel:07920021955" className="font-semibold text-base hover:text-amber-400">07920021955</a>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="w-10 h-10 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold">✉️</span>
                <div>
                  <p className="text-xs text-gray-400 uppercase">Email</p>
                  <a href="mailto:info@fokoremovals.co.uk" className="font-semibold text-base hover:text-amber-400">info@fokoremovals.co.uk</a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <span className="w-10 h-10 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold flex-shrink-0">📍</span>
                <div>
                  <p className="text-xs text-gray-400 uppercase">Office Address</p>
                  <p className="font-semibold text-base">29 Middle Avenue, Loughborough LE11 5HZ</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            <h3 className="text-xl font-bold mb-6">Client Contact Form</h3>
            {submitted ? (
              <div className="text-center py-10 space-y-3">
                <p className="text-amber-400 text-2xl font-bold">✓ Message Sent!</p>
                <p className="text-sm text-gray-400">Thank you for contacting Foko Removals. We will respond shortly.</p>
                <button onClick={() => setSubmitted(false)} className="bg-amber-500 text-slate-950 px-5 py-2.5 rounded-lg font-semibold hover:bg-amber-400 transition">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Your Name" className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white outline-none focus:border-amber-500" />
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="Email Address" className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white outline-none focus:border-amber-500" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="Phone Number" className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white outline-none focus:border-amber-500" />
                  <input type="text" name="address" required value={formData.address} onChange={handleChange} placeholder="Pickup / Delivery Address" className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white outline-none focus:border-amber-500" />
                </div>
                <textarea name="message" rows="4" required value={formData.message} onChange={handleChange} placeholder="Tell us about your move (items, date, postcodes)..." className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white outline-none focus:border-amber-500"></textarea>
                <button type="submit" className="w-full bg-amber-500 text-slate-950 font-bold py-3 px-6 rounded-lg hover:bg-amber-400 transition cursor-pointer">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
