import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header({ scrollY }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuItems = ['Home', 'Collections', 'Process', 'Contact'];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-[#fbf9f4]/90 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">

        {/* Logo Area */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-11 h-11 bg-[#124231] rounded-full flex items-center justify-center relative z-10">
              <span className="text-white font-serif font-bold text-sm tracking-wider">NKJ</span>
            </div>
          </div>
          <div className="flex flex-col ml-1">
            <span className="text-sm font-bold font-serif text-[#124231] leading-tight">NKJ Crochet</span>
            <span className="text-[11px] text-[#2da97a] font-bold leading-tight">& Craft</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item, i) => (
            <a
              key={i}
              href={`#${item.toLowerCase()}`}
              className="text-[#1b2522] font-semibold text-sm hover:text-[#2da97a] transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <button className="hidden md:block px-6 py-2.5 bg-[#124231] text-white text-sm font-semibold rounded-full hover:bg-[#1a5b46] transition-all shadow-sm">
          Contact Us
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden relative w-8 h-8 flex items-center justify-center text-[#124231]"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#fbf9f4] border-t border-gray-200">
          <div className="px-4 py-4 space-y-2">
            {menuItems.map((item, i) => (
              <a
                key={i}
                href={`#${item.toLowerCase()}`}
                className="block text-[#1b2522] font-semibold text-sm hover:text-[#2da97a] transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="w-full mt-2 px-6 py-2.5 bg-[#124231] text-white text-sm font-semibold rounded-full hover:bg-[#1a5b46]">
              Contact Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
