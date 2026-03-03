import { Flower2 } from 'lucide-react';
import illustration1 from '../assets/illustration1.svg';
import illustration2 from '../assets/illustration2.svg';
import lines from '../assets/lines.svg';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#fbf9f4]">
      {/* Top Background Gradient */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-[#eaf4ef]/60 to-transparent pointer-events-none"></div>

      {/* Uploaded Abstract SVG Decorations - Inverted to make them dark/visible */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] pointer-events-none z-0">
        <img src={illustration1} alt="" className="w-full h-full object-contain invert opacity-15" style={{ objectPosition: 'top right' }} />
      </div>

      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] pointer-events-none z-0">
        <img src={illustration2} alt="" className="w-full h-full object-contain invert opacity-15" style={{ objectPosition: 'bottom left' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-10">
        {/* Badge with exact styles from reference */}
        <div className="inline-flex items-center gap-2 mb-8 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <div className="px-6 py-2 bg-white/80 backdrop-blur-sm rounded-full border-2 border-[#86efac] shadow-[0_4px_15px_-3px_rgba(134,239,172,0.3)] inline-flex items-center gap-3 relative">

            <span className="text-[#1b2522] text-sm font-semibold tracking-wide font-sans">Handcrafted with Love & Passion</span>
          </div>
        </div>

        {/* Main Heading exact styling from reference */}
        <div className="relative mb-6 animate-fadeInUp flex justify-center items-center" style={{ animationDelay: '0.4s' }}>

          {/* Decorative lines attached underneath the text */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-64 h-24 pointer-events-none z-0 opacity-25 invert">
            <img src={lines} alt="" className="w-full h-full object-contain" />
          </div>

          <h1 className="relative font-serif text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight z-10">
            <span className="text-[#1b2522]">Blooming </span>
            <span className="text-[#21674a]">Creations</span>
          </h1>

        </div>


        {/* Subtitle exact copy from reference font styling */}
        <p className="text-[17px] text-[#2c3230] max-w-2xl mx-auto mb-10 animate-fadeInUp font-medium leading-relaxed" style={{ animationDelay: '0.6s' }}>
          Each bouquet is a masterpiece of color, texture, and emotion.<br />
          Crafted by hand with passion and creativity that never fades.
        </p>

        {/* Exact CTA Buttons from Reference */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
          <a href="#collections" className="px-8 py-3.5 bg-[#124231] text-white font-semibold rounded-full hover:bg-[#1a5b46] transition-all duration-300 text-base inline-flex items-center gap-2 shadow-sm">
            <Flower2 size={18} strokeWidth={2.5} />
            Explore Collections
          </a>
          <a href="#contact" className="px-8 py-3.5 border-2 border-[#124231] text-[#1b2522] font-semibold rounded-full hover:bg-gray-100/50 transition-all duration-300 text-base shadow-sm">
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
