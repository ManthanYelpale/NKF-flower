import { useState, useEffect } from 'react';
import { Flower, Flower2, Leaf, Heart } from 'lucide-react';

export default function Hero() {
  const [floatingIcons, setFloatingIcons] = useState([]);

  useEffect(() => {
    const icons = [
      { Icon: Flower, color: '#f43f5e', size: 28 },
      { Icon: Flower2, color: '#ec4899', size: 24 },
      { Icon: Leaf, color: '#10b981', size: 22 },
      { Icon: Heart, color: '#f472b6', size: 20 },
      { Icon: Flower, color: '#e879f9', size: 26 },
      { Icon: Flower2, color: '#fb7185', size: 22 },
      { Icon: Leaf, color: '#34d399', size: 20 },
      { Icon: Heart, color: '#f9a8d4', size: 18 },
      { Icon: Flower, color: '#c084fc', size: 24 },
      { Icon: Flower2, color: '#f43f5e', size: 20 },
    ];

    const generated = icons.map((item, i) => ({
      ...item,
      id: i,
      left: 5 + Math.random() * 90,
      top: 10 + Math.random() * 80,
      delay: i * 0.6,
      duration: 4 + Math.random() * 4,
      rotation: Math.random() * 360,
    }));
    setFloatingIcons(generated);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-br from-rose-300/40 to-transparent rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-gradient-to-br from-purple-300/40 to-transparent rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-gradient-to-br from-pink-300/40 to-transparent rounded-full blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Floating Lucide icons */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingIcons.map((item) => {
          const { Icon } = item;
          return (
            <div
              key={item.id}
              className="absolute opacity-15"
              style={{
                left: `${item.left}%`,
                top: `${item.top}%`,
                animation: `floatDelicate ${item.duration}s ease-in-out infinite`,
                animationDelay: `${item.delay}s`,
                transform: `rotate(${item.rotation}deg)`,
              }}
            >
              <Icon size={item.size} color={item.color} strokeWidth={1.5} />
            </div>
          );
        })}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-6 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <span className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-gray-800 border-2 border-rose-300 shadow-md">
            Handcrafted with Love & Passion
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-fadeInUp text-gray-900" style={{ animationDelay: '0.4s' }}>
          <span>Blooming </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-red-500">Creations</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-gray-800 max-w-2xl mx-auto mb-8 animate-fadeInUp font-medium" style={{ animationDelay: '0.6s' }}>
          Each bouquet is a masterpiece of color, texture, and emotion. Crafted by hand with passion and creativity that never fades.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
          <a href="#collections" className="px-8 py-4 bg-gradient-to-r from-rose-500 to-red-500 text-white font-semibold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 text-lg inline-flex items-center gap-2">
            <Flower2 size={20} />
            Explore Collections
          </a>
          <a href="#contact" className="px-8 py-4 border-2 border-gray-800 text-gray-800 font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 text-lg">
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
