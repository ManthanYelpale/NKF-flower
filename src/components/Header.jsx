import { useState } from 'react';
import { Flower2, Menu, X } from 'lucide-react';

export default function Header({ scrollY }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = ['Home', 'Collections', 'Process', 'Contact'];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="relative w-12 h-12 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-500 to-red-500 rounded-full"></div>
            <span className="relative text-xl font-bold font-display text-white">NKJ</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold font-display text-gray-900">NKJ Crochet</span>
            <span className="text-xs text-rose-500 font-semibold">& Craft</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item, i) => (
            <a
              key={i}
              href={`#${item.toLowerCase()}`}
              className="text-gray-900 font-semibold hover:text-rose-500 transition-all duration-300 relative group"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-500 to-red-500 group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <button className="hidden md:block px-6 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white font-semibold rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300">
          Contact Us
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden relative w-8 h-8 flex items-center justify-center text-gray-900"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t-2 border-gray-200">
          <div className="px-4 py-4 space-y-3">
            {menuItems.map((item, i) => (
              <a
                key={i}
                href={`#${item.toLowerCase()}`}
                className="block text-gray-900 font-semibold hover:text-rose-500 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="w-full px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white font-semibold rounded-full">
              Contact Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
