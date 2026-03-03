import { useState } from 'react';

export default function Collections() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const collections = [
    {
      id: 1,
      name: 'Romance Blooms',
      description: 'Elegant roses and peonies in soft pastels',
      price: '₱850',
      colors: ['rose-light', 'coral-soft', 'blush'],
      image: '/images/romance-blooms.png',
      delay: 0,
    },
    {
      id: 2,
      name: 'Serene Garden',
      description: 'Mixed flowers with calming mint and lavender',
      price: '₱750',
      colors: ['mint', 'lavender', 'sky-light'],
      image: '/images/serene-garden.png',
      delay: 0.1,
    },
    {
      id: 3,
      name: 'Sunset Dreams',
      description: 'Warm peachy and coral tones with greenery',
      price: '₱900',
      colors: ['peach', 'coral-soft', 'butter'],
      image: '/images/sunset-dreams.png',
      delay: 0.2,
    },
    {
      id: 4,
      name: 'Dreamy Twilight',
      description: 'Lavender and mauve with delicate accents',
      price: '₱800',
      colors: ['lavender', 'mauve', 'sky-light'],
      image: '/images/dreamy-twilight.png',
      delay: 0.3,
    },
    {
      id: 5,
      name: 'Fresh Vibes',
      description: 'Bright and cheerful mixed seasonal blooms',
      price: '₱700',
      colors: ['mint', 'butter', 'blush'],
      image: '/images/fresh-vibes.png',
      delay: 0.4,
    },
    {
      id: 6,
      name: 'Luxury Prestige',
      description: 'Premium selection with exotic arrangements',
      price: '₱1,200',
      colors: ['rose-light', 'lavender', 'peach'],
      image: '/images/luxury-prestige.png',
      delay: 0.5,
    },
  ];

  return (
    <section id="collections" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16 animate-fadeInUp">
        <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4 text-gray-900">
          <span>Curated </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 to-green-900">Collections</span>
        </h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto font-medium">
          Explore our carefully curated bouquet collections. Interested in any? Contact us for details!
        </p>
      </div>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {collections.map((collection) => (
          <div
            key={collection.id}
            className="group animate-fadeInUp card-hover"
            style={{ animationDelay: `${collection.delay}s` }}
            onMouseEnter={() => setHoveredCard(collection.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Card Container */}
            <div className="h-full rounded-3xl overflow-hidden bg-white border-2 border-gray-200 hover:border-emerald-400 transition-all duration-300 shadow-lg hover:shadow-2xl">
              {/* Image Area */}
              <div className="relative h-64 overflow-hidden bg-gray-200">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold text-gray-900 mb-2 group-hover:text-emerald-700 transition-all duration-300">
                  {collection.name}
                </h3>

                <p className="text-gray-700 text-sm mb-4 min-h-10 font-medium">
                  {collection.description}
                </p>

                {/* Color Palette */}
                <div className="flex items-center gap-2 mb-4">
                  {collection.colors.map((color, i) => (
                    <div
                      key={i}
                      className="w-5 h-5 rounded-full border-2 border-gray-300 shadow-sm hover:scale-125 transition-transform"
                      style={{
                        backgroundColor: `rgb(${color === 'rose-light' ? '255, 228, 225' :
                          color === 'coral-soft' ? '255, 212, 204' :
                            color === 'blush' ? '255, 228, 225' :
                              color === 'lavender' ? '230, 213, 255' :
                                color === 'mint' ? '212, 241, 228' :
                                  color === 'peach' ? '255, 229, 204' :
                                    color === 'sky-light' ? '212, 231, 247' :
                                      color === 'mauve' ? '232, 215, 241' : '255, 249, 225'
                          })`,
                      }}
                      title={color}
                    />
                  ))}
                </div>

                {/* Price and Contact Info */}
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-emerald-700">
                    {collection.price}
                  </span>
                  <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                    Contact to Order
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info Banner */}
      <div className="mt-16 p-8 bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl border-2 border-emerald-200 text-center">
        <p className="text-gray-800 font-semibold text-lg mb-4">
          💐 Love any of these bouquets? <span className="text-emerald-700">Reach out to us!</span>
        </p>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Each bouquet is handcrafted specially for you. Contact us with your preference and we'll create something beautiful!
        </p>
      </div>
    </section>
  );
}
