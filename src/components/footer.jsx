import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', address: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', address: '', message: '' });
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold">🚚</div>
              <span className="text-2xl font-extrabold tracking-wide">
                FOKO<span className="text-amber-400">REMOVALS</span>
              </span>
            </div>
            <h2 className="text-3xl font-extrabold">Get a Free Quote Today</h2>
            <p className="text-gray-400 max-w-md">Reliable man &amp; van and removal services based in Loughborough, serving across the UK.</p>
            <div className="space-y-3 text-sm">
              <p><span className="text-amber-400 font-semibold">WhatsApp / Phone:</span> <a href="tel:07920021955" className="hover:text-amber-400">07920021955</a></p>
              <p><span className="text-amber-400 font-semibold">Email:</span> <a href="mailto:info@fokoremovals.co.uk" className="hover:text-amber-400">info@fokoremovals.co.uk</a></p>
              <p><span className="text-amber-400 font-semibold">Location:</span> 29 Middle Avenue, Loughborough LE11 5HZ</p>
            </div>
            <div className="pt-4 border-t border-slate-800 flex gap-6 text-sm text-gray-400">
              <Link to="/" className="hover:text-amber-400">Home</Link>
              <Link to="/contact" className="hover:text-amber-400">Contact</Link>
              <Link to="/services" className="hover:text-amber-400">Services</Link>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold mb-4">Client Contact Form</h3>
            {submitted ? (
              <div className="text-center py-8 space-y-3">
                <p className="text-amber-400 text-2xl font-bold">✓ Quote Request Submitted!</p>
                <p className="text-sm text-gray-400">We will get back to you shortly.</p>
                <button onClick={() => setSubmitted(false)} className="bg-amber-500 text-slate-950 px-5 py-2 rounded-lg font-semibold">Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Name" className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-lg text-white outline-none focus:border-amber-500" />
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="Email" className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-lg text-white outline-none focus:border-amber-500" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="Phone Number" className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-lg text-white outline-none focus:border-amber-500" />
                  <input type="text" name="address" required value={formData.address} onChange={handleChange} placeholder="Address / Postcode" className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-lg text-white outline-none focus:border-amber-500" />
                </div>
                <textarea name="message" rows="3" required value={formData.message} onChange={handleChange} placeholder="Message" className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-lg text-white outline-none focus:border-amber-500"></textarea>
                <button type="submit" className="w-full bg-amber-500 text-slate-950 font-bold py-3 rounded-lg hover:bg-amber-400 transition">Submit</button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400">
          <p className="font-bold text-white">FOKO<span className="text-amber-400">REMOVALS</span></p>
          <p>&copy; {new Date().getFullYear()} FOKOREMOVALS Technology. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
