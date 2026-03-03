export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Image/Illustration */}
        <div className="relative animate-slideInLeft">
          <div className="relative w-full aspect-square rounded-3xl overflow-hidden bg-white shadow-2xl">
            {/* Illustration with SVG */}
            <svg viewBox="0 0 200 300" className="w-full h-full">
              {/* Vase */}
              <path d="M70 120 Q70 100 75 90 L125 90 Q130 100 130 120 L130 220 Q130 240 110 240 L90 240 Q70 240 70 220 Z"
                fill="#F5E6D3" stroke="#D4AF85" strokeWidth="2" />

              {/* Flowers */}
              {/* Rose */}
              <circle cx="85" cy="40" r="12" fill="#E91E63" opacity="0.9" />
              <circle cx="75" cy="50" r="10" fill="#C2185B" opacity="0.8" />
              <circle cx="95" cy="50" r="10" fill="#C2185B" opacity="0.8" />
              <circle cx="80" cy="65" r="8" fill="#AD1457" opacity="0.9" />
              <circle cx="90" cy="65" r="8" fill="#AD1457" opacity="0.9" />

              {/* Tulips */}
              <ellipse cx="115" cy="60" rx="8" ry="15" fill="#FFB6C1" opacity="0.9" />
              <ellipse cx="110" cy="58" rx="6" ry="12" fill="#FF69B4" opacity="0.8" />
              <ellipse cx="120" cy="58" rx="6" ry="12" fill="#FF69B4" opacity="0.8" />

              {/* Baby's breath style flowers */}
              <circle cx="100" cy="45" r="2" fill="#FFC0CB" opacity="0.8" />
              <circle cx="105" cy="50" r="2" fill="#FFC0CB" opacity="0.8" />
              <circle cx="95" cy="55" r="2" fill="#FFC0CB" opacity="0.8" />
              <circle cx="110" cy="75" r="2" fill="#FFC0CB" opacity="0.8" />

              {/* Stems */}
              <line x1="85" y1="80" x2="85" y2="120" stroke="#228B22" strokeWidth="2" opacity="0.8" />
              <line x1="115" y1="75" x2="115" y2="120" stroke="#228B22" strokeWidth="2" opacity="0.8" />
              <line x1="100" y1="75" x2="100" y2="120" stroke="#228B22" strokeWidth="2" opacity="0.8" />

              {/* Decorative leaves */}
              <ellipse cx="80" cy="100" rx="5" ry="12" fill="#90EE90" opacity="0.6" transform="rotate(-30 80 100)" />
              <ellipse cx="120" cy="95" rx="5" ry="12" fill="#90EE90" opacity="0.6" transform="rotate(30 120 95)" />
            </svg>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="p-4 bg-white rounded-2xl border-2 border-emerald-200 shadow-md text-center hover:shadow-lg transition-all">
              <p className="text-3xl font-bold text-emerald-700">500+</p>
              <p className="text-sm text-gray-800 mt-2 font-semibold">Happy Customers</p>
            </div>
            <div className="p-4 bg-white rounded-2xl border-2 border-green-200 shadow-md text-center hover:shadow-lg transition-all">
              <p className="text-3xl font-bold text-green-800">1000+</p>
              <p className="text-sm text-gray-800 mt-2 font-semibold">Bouquets Created</p>
            </div>
          </div>
        </div>

        {/* Right: Content */}
        <div className="animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-6 text-gray-900">
            <span>The Art of </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 to-green-900">Passion</span>
          </h2>

          <p className="text-lg text-gray-800 mb-6 leading-relaxed font-medium">
            What began as a personal passion has blossomed into NJK Crochet and Craft. Every flower bouquet we create is a testament to dedication, creativity, and an unwavering love for beauty.
          </p>

          <p className="text-base text-gray-700 mb-8 leading-relaxed">
            She decided to make flowers and turn it into a business because it's her passion. She loves creating something beautiful from simple crafts. Even if she makes bouquets over and over again, she never gets tired of doing it. Because of that passion, her creativity continues to grow.
          </p>

          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-700 to-green-900 flex items-center justify-center flex-shrink-0 mt-1 shadow-md">
                <span className="text-white font-bold">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Handcrafted Excellence</h3>
                <p className="text-gray-700">Each bouquet is meticulously crafted with attention to every detail, color, and texture.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-700 to-teal-800 flex items-center justify-center flex-shrink-0 mt-1 shadow-md">
                <span className="text-white font-bold">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Endless Creativity</h3>
                <p className="text-gray-700">Our passion never fades. We continuously innovate and create fresh designs that inspire.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-700 to-emerald-800 flex items-center justify-center flex-shrink-0 mt-1 shadow-md">
                <span className="text-white font-bold">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Pure Love in Every Creation</h3>
                <p className="text-gray-700">Whether it's the first bouquet or the thousandth, the love and care remain constant.</p>
              </div>
            </div>
          </div>

          <button className="px-8 py-3 bg-gradient-to-r from-emerald-800 to-green-900 text-white font-semibold rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300">
            Discover Our Journey
          </button>
        </div>
      </div>
    </section>
  );
}
