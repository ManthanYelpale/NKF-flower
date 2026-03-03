import { Flower2, CreditCard, Store, Smartphone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t-2 border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-700 to-green-900 rounded-full opacity-60"></div>
                <span className="relative text-lg font-bold font-display text-white">NKJ</span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold font-display text-gray-900">NKJ</span>
                <span className="text-xs text-emerald-700">Crochet & Craft</span>
              </div>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed font-medium">
              Handcrafted flower bouquets made with passion and creativity. Each bloom tells a story.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Shop</h3>
            <ul className="space-y-2">
              {['Collections', 'Custom Orders', 'Gift Ideas', 'Special Occasions'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-700 text-sm hover:text-emerald-700 transition-colors font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">About</h3>
            <ul className="space-y-2">
              {['Crafting Process', 'Meet the Creator', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-700 text-sm hover:text-emerald-700 transition-colors font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
            <ul className="space-y-2">
              {['Contact Us', 'FAQs', 'Customization Guide', 'Care Tips'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-700 text-sm hover:text-emerald-700 transition-colors font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-200 mb-12"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="text-gray-700 text-sm font-medium">
            © {currentYear} NKJ Crochet & Craft. All rights reserved. 🌸
          </p>

          {/* Links */}
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Settings'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-gray-700 text-sm hover:text-emerald-700 transition-colors font-medium"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Payment Methods */}
          <div className="flex gap-2">
            {[CreditCard, Store, Smartphone].map((Icon, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full bg-gray-100 border-2 border-gray-200 flex items-center justify-center text-gray-600"
              >
                <Icon size={14} />
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="mt-12 flex items-center justify-center gap-2 text-sm text-gray-600">
          <span>Made with</span>
          <Flower2 size={20} className="text-emerald-600 animate-pulse" />
          <span>and passion in every petal</span>
        </div>
      </div>
    </footer>
  );
}
