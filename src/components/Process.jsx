import { Target, Pencil, Gift, Phone } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      number: '01',
      title: 'Choose Your Style',
      description: 'Browse our collections and select the bouquet that speaks to your heart.',
      Icon: Target,
      delay: 0,
    },
    {
      number: '02',
      title: 'Customize Details',
      description: 'Tell us your preferences - colors, size, and any special message for your loved one.',
      Icon: Pencil,
      delay: 0.2,
    },
    {
      number: '03',
      title: 'We Create Magic',
      description: 'Our artisans handcraft your bouquet with love, passion, and meticulous attention to detail.',
      Icon: Gift,
      delay: 0.4,
    },
    {
      number: '04',
      title: 'Contact & Order',
      description: 'Reach out to us with your choice, and we will craft something beautiful specially for you.',
      Icon: Phone,
      delay: 0.6,
    },
  ];

  return (
    <section id="process" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4 animate-fadeInUp text-gray-900">
          <span>Our Creative </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 to-green-900">Process</span>
        </h2>
        <p className="text-lg text-gray-800 max-w-2xl mx-auto animate-fadeInUp font-medium" style={{ animationDelay: '0.1s' }}>
          From inspiration to creation, here's how we turn your ideas into beautiful bouquets.
        </p>
      </div>

      {/* Process Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {steps.map((step, index) => (
          <div
            key={step.number}
            className="group animate-fadeInUp relative"
            style={{ animationDelay: `${step.delay}s` }}
          >
            {/* Connecting line (hidden on mobile) */}
            {index < steps.length - 1 && (
              <div className="hidden lg:block absolute top-20 left-1/2 w-full h-1 bg-gradient-to-r from-emerald-400/60 to-transparent -z-10"></div>
            )}

            {/* Card */}
            <div className="bg-white rounded-2xl p-8 border-2 border-gray-200 hover:border-emerald-400 transition-all duration-300 h-full hover:shadow-xl">
              {/* Number Badge */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-700 to-green-900 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <span className="text-white text-2xl font-bold font-display">{step.number}</span>
              </div>

              {/* Icon */}
              <div className="mb-4 text-emerald-700 group-hover:scale-110 transition-transform duration-300">
                <step.Icon size={40} strokeWidth={1.5} />
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-700 transition-all duration-300">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-gray-700 text-sm leading-relaxed font-medium">
                {step.description}
              </p>

              {/* Decorative accent */}
              <div className="absolute top-4 right-4 w-12 h-12 bg-emerald-200/50 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Info Section */}
      <div className="bg-white rounded-2xl p-8 md:p-12 border-2 border-emerald-200 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Time Estimate */}
          <div className="text-center animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
            <div className="text-4xl font-bold text-emerald-700 mb-2">Custom Made</div>
            <p className="text-gray-900 font-semibold">Made Just For You</p>
            <p className="text-sm text-gray-700 mt-2">Each bouquet is handcrafted specially according to your preferences</p>
          </div>

          {/* Quality Guarantee */}
          <div className="text-center animate-fadeInUp" style={{ animationDelay: '1s' }}>
            <div className="text-4xl font-bold text-green-800 mb-2">100%</div>
            <p className="text-gray-900 font-semibold">Satisfaction Guarantee</p>
            <p className="text-sm text-gray-700 mt-2">We stand behind every creation we make with love and care</p>
          </div>

          {/* Custom Orders */}
          <div className="text-center animate-fadeInUp" style={{ animationDelay: '1.2s' }}>
            <div className="text-4xl font-bold text-teal-700 mb-2">Unique</div>
            <p className="text-gray-900 font-semibold">One of a Kind</p>
            <p className="text-sm text-gray-700 mt-2">Unlimited designs tailored to your vision and special moments</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center mt-16 animate-fadeInUp" style={{ animationDelay: '1.4s' }}>
        <p className="text-gray-800 text-lg mb-6 font-semibold">Ready to order your custom bouquet?</p>
        <button className="px-10 py-4 bg-gradient-to-r from-emerald-800 to-green-900 text-white font-semibold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 text-lg">
          Get In Touch
        </button>
      </div>
    </section>
  );
}
