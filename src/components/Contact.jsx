import { useState } from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Pin, Music } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const socialLinks = [
    { name: 'Instagram', Icon: Instagram, url: 'https://www.instagram.com/nkjcrochetandcraft' },
    { name: 'Facebook', Icon: Facebook, url: 'https://www.facebook.com/nkjcrochetandcraft' },
    { name: 'Pinterest', Icon: Pin, url: 'https://www.pinterest.com/nkjcrochetandcraft' },
    { name: 'TikTok', Icon: Music, url: 'https://www.tiktok.com/@nkjcrochetandcraft' },
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16 animate-fadeInUp">
        <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4 text-gray-900">
          <span>Get in </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 to-green-900">Touch</span>
        </h2>
        <p className="text-lg text-gray-800 max-w-2xl mx-auto font-medium">
          Have a special bouquet in mind? Reach out and let's create something beautiful for your special moment!
        </p>
      </div>

      {/* Contact Container */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <div className="animate-slideInLeft">
          <div className="space-y-8">
            {/* Phone */}
            <div className="flex gap-4 group">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-700 to-green-900 flex items-center justify-center flex-shrink-0 group-hover:shadow-lg transition-all shadow-md">
                <Phone size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Call Us</h3>
                <p className="text-gray-800 font-medium">+1 (555) 123-4567</p>
                <p className="text-sm text-gray-600">Mon-Fri, 10am-6pm</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4 group">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-700 to-teal-800 flex items-center justify-center flex-shrink-0 group-hover:shadow-lg transition-all shadow-md">
                <Mail size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Email Us</h3>
                <p className="text-gray-800 font-medium">hello@nkjcrochet.com</p>
                <p className="text-sm text-gray-600">We'll reply within 24 hours</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex gap-4 group">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-700 to-emerald-800 flex items-center justify-center flex-shrink-0 group-hover:shadow-lg transition-all shadow-md">
                <MapPin size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Visit Us</h3>
                <p className="text-gray-800 font-medium">123 Craft Street, Artisan City</p>
                <p className="text-sm text-gray-600">By appointment, Monday-Saturday</p>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Follow Us</h3>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center hover:bg-gradient-to-br hover:from-emerald-700 hover:to-green-900 hover:text-white hover:border-emerald-600 transition-all duration-300 shadow-md text-gray-700"
                    title={social.name}
                  >
                    <social.Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Testimonial */}
          <div className="mt-12 p-6 bg-emerald-50 rounded-2xl border-2 border-emerald-200">
            <p className="text-gray-800 font-semibold mb-4 italic">
              "Every bouquet from NKJ is a masterpiece. The passion and creativity shine through in every arrangement. Highly recommend!"
            </p>
            <p className="text-sm text-gray-700 font-bold">— Sarah M., Happy Customer</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 border-2 border-gray-200 shadow-xl hover:shadow-2xl transition-all">
            {/* Name Input */}
            <div className="mb-6">
              <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                Your Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Tell us your name"
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-emerald-600 focus:outline-none focus:bg-white transition-all placeholder-gray-400 text-gray-900 font-medium"
              />
            </div>

            {/* Email Input */}
            <div className="mb-6">
              <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-emerald-600 focus:outline-none focus:bg-white transition-all placeholder-gray-400 text-gray-900 font-medium"
              />
            </div>

            {/* Message Input */}
            <div className="mb-8">
              <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                Your Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell us about your custom order or inquiry..."
                rows="5"
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-emerald-600 focus:outline-none focus:bg-white transition-all placeholder-gray-400 resize-none text-gray-900 font-medium"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-emerald-800 to-green-900 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 text-lg"
            >
              {submitted ? '✓ Message Sent!' : 'Send Message'}
            </button>

            {/* Success Message */}
            {submitted && (
              <div className="mt-4 p-4 bg-green-100 border-2 border-green-500 text-gray-800 rounded-xl text-center font-semibold animate-fadeInUp">
                Thank you! We'll get back to you soon. 💐
              </div>
            )}

            {/* Form Note */}
            <p className="text-xs text-gray-600 mt-4 text-center font-medium">
              We respond to all inquiries within 24 hours during business days.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
