import React, { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-autumn-brown">
              🏡 CleanHome Services
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#services" className="text-gray-700 hover:text-autumn-orange transition-colors">Services</a>
              <a href="#why-choose-us" className="text-gray-700 hover:text-autumn-orange transition-colors">Why Choose Us</a>
              <a href="#contact" className="text-gray-700 hover:text-autumn-orange transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-autumn-beige to-white section-padding">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
              Get Your Home Holiday-Ready! 🍂🏡✨
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Let us handle the cleaning, so you can focus on family, friends, and feasting.
            </p>
            <a 
              href="tel:+14809323915" 
              className="btn-primary text-lg inline-block animate-slide-up"
            >
              📞 Call Now: (480) 932-3915
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Cleaning Services
            </h2>
            <p className="text-xl text-gray-600">
              Professional cleaning solutions for every holiday need
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="text-4xl mb-4">🧽</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Floor Cleaning</h3>
              <p className="text-gray-600">Deep cleaning and sanitizing of all floor types</p>
            </div>
            
            <div className="card text-center">
              <div className="text-4xl mb-4">🪟</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Window Cleaning</h3>
              <p className="text-gray-600">Crystal clear windows for perfect holiday views</p>
            </div>
            
            <div className="card text-center">
              <div className="text-4xl mb-4">🧼</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Kitchen & Bathroom Deep Clean</h3>
              <p className="text-gray-600">Thorough sanitization of high-traffic areas</p>
            </div>
            
            <div className="card text-center">
              <div className="text-4xl mb-4">🦃</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Pre-Thanksgiving Cleaning</h3>
              <p className="text-gray-600">Specialized cleaning to prepare for holiday gatherings</p>
            </div>
            
            <div className="card text-center">
              <div className="text-4xl mb-4">🎉</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Post-Event Cleanup</h3>
              <p className="text-gray-600">Complete cleanup after your holiday celebrations</p>
            </div>
            
            <div className="card text-center">
              <div className="text-4xl mb-4">⚙️</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Custom Requests</h3>
              <p className="text-gray-600">Tailored cleaning solutions for your specific needs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-choose-us" className="section-padding bg-gradient-to-br from-white to-autumn-beige">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-gray-600">
              Experience the difference with our professional cleaning services
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <div className="text-2xl text-autumn-orange">✅</div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Stress-free holiday preparation</h3>
                <p className="text-gray-600">Focus on what matters most while we handle the cleaning</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="text-2xl text-autumn-orange">✅</div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Experienced, professional cleaners</h3>
                <p className="text-gray-600">Trained professionals with years of cleaning expertise</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="text-2xl text-autumn-orange">✅</div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Flexible scheduling</h3>
                <p className="text-gray-600">We work around your schedule to accommodate your needs</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="text-2xl text-autumn-orange">✅</div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Attention to detail</h3>
                <p className="text-gray-600">Every corner, every surface gets our meticulous care</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offer Section */}
      <section className="section-padding bg-autumn-orange text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Spots are filling up quickly!
          </h2>
          <p className="text-xl mb-8">
            Call now to schedule your holiday clean-up and ensure your home is ready for the season.
          </p>
          <a 
            href="tel:+14809323915" 
            className="btn-secondary text-lg inline-block"
          >
            📞 Book Your Cleaning Today
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Get In Touch
            </h2>
            <p className="text-xl text-gray-600">
              Ready to get your home holiday-ready? Contact us today!
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📞</span>
                    <a href="tel:+14809323915" className="text-xl text-autumn-orange hover:text-warm-orange transition-colors">
                      (480) 932-3915
                    </a>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📧</span>
                    <span className="text-xl text-gray-700">info@cleanhome.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">📍</span>
                    <span className="text-xl text-gray-700">Serving the Greater Phoenix Area</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">Service Area</h4>
                <div className="bg-gray-200 rounded-lg h-48 flex items-center justify-center">
                  <p className="text-gray-600">📍 Google Maps Integration Placeholder</p>
                </div>
              </div>
            </div>
            
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-autumn-orange focus:border-transparent transition-all"
                    placeholder="Your full name"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-autumn-orange focus:border-transparent transition-all"
                    placeholder="(480) 932-3915"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-autumn-orange focus:border-transparent transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-autumn-orange focus:border-transparent transition-all resize-none"
                    placeholder="Tell us about your cleaning needs..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="btn-primary w-full text-lg"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-autumn-brown text-white section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">🏡 CleanHome Services</h3>
              <p className="text-autumn-beige">
                Professional cleaning services for your holiday needs. 
                Let us make your home shine for the season.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-autumn-beige">
                <p>📞 (480) 932-3915</p>
                <p>📧 info@cleanhome.com</p>
                <p>📍 Greater Phoenix Area</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-autumn-orange rounded-full flex items-center justify-center hover:bg-warm-orange transition-colors cursor-pointer">
                  <span className="text-white">f</span>
                </div>
                <div className="w-10 h-10 bg-autumn-orange rounded-full flex items-center justify-center hover:bg-warm-orange transition-colors cursor-pointer">
                  <span className="text-white">📷</span>
                </div>
                <div className="w-10 h-10 bg-autumn-orange rounded-full flex items-center justify-center hover:bg-warm-orange transition-colors cursor-pointer">
                  <span className="text-white">📘</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-autumn-orange pt-8 text-center text-autumn-beige">
            <p>&copy; 2024 CleanHome Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
