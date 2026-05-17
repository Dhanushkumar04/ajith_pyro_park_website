import React from 'react';
import { MapPin, Phone, Clock, Star, Navigation, MessageCircle, Instagram, ChevronRight, Sparkles, Shield, Award, Users } from 'lucide-react';

const AboutStorePage = () => {
  const storeInfo = {
    name: 'S. Ajith Pyro Park',
    address: '1/725, Sivakasi to Vembakottai Road, Vembakottai, Tamil Nadu 626131',
    phones: ['+91-9047512640', '+91-8925359750'],
    email: 'support@ajithpyro.com',
    mapUrl: 'https://maps.app.goo.gl/pyy3VmtojuerS376A?g_st=aw',
    instagram: 'https://www.instagram.com/abdularavin/',
    coordinates: { lat: 9.91783685, lng: 78.1228236 },
    rating: 4.8,
    reviews: 120,
    established: 2023,
  };

  const highlights = [
    {
      icon: <Sparkles className="text-accent-pink" size={28} />,
      title: 'Premium Collection',
      description: 'Over 500+ varieties of crackers sourced from the finest manufacturers in Sivakasi.'
    },
    {
      icon: <Shield className="text-accent-gold" size={28} />,
      title: 'Safety First',
      description: 'All products pass rigorous quality checks and comply with PESO safety standards.'
    },
    {
      icon: <Award className="text-accent-purple" size={28} />,
      title: 'Best Prices',
      description: 'Factory-direct pricing with up to 60% discount on MRP. No middlemen involved.'
    },
    {
      icon: <Users className="text-green-400" size={28} />,
      title: 'Trusted by Thousands',
      description: 'Serving happy customers since 2023 with a 4.8★ rating on Google Maps.'
    }
  ];

  const hours = [
    { day: 'Monday – Saturday', time: '8:00 AM – 9:00 PM' },
    { day: 'Sunday', time: '9:00 AM – 8:00 PM' },
    { day: 'Festival Season', time: 'Open 24/7' },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[40vh] sm:h-[50vh] min-h-[300px] sm:min-h-[400px] flex items-center justify-center overflow-hidden rounded-2xl sm:rounded-3xl mx-3 sm:mx-4 mt-3 sm:mt-4">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1498931299210-d53b06e2a9e0?auto=format&fit=crop&q=80&w=2000"
            alt="Fireworks Sky"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/80 via-primary-dark/50 to-primary-dark"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent-gold/10 border border-accent-gold/20 text-accent-gold text-sm font-bold mb-6 animate-slide-in">
            SINCE {storeInfo.established}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 animate-slide-in" style={{ animationDelay: '0.1s' }}>
            About{' '}
            <span className="bg-gradient-to-r from-accent-pink via-accent-gold to-accent-purple bg-clip-text text-transparent">
              {storeInfo.name}
            </span>
          </h1>
          <p className="text-secondary text-base sm:text-lg md:text-xl max-w-2xl mx-auto animate-slide-in" style={{ animationDelay: '0.2s' }}>
            Your trusted destination for premium quality fireworks in Sivakasi. We bring joy, color, and celebration to every occasion.
          </p>
        </div>
      </section>

      {/* Store Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose Us</h2>
          <p className="text-secondary max-w-xl mx-auto">We are committed to delivering the best fireworks experience with unmatched quality and service.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="glass-card rich-card p-6 text-center group hover:scale-[1.03] transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-white/10 transition-colors">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold mb-2">{item.title}</h3>
              <p className="text-secondary text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Store Details + Map */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Store Info */}
          <div className="glass-card rich-card p-5 sm:p-8 space-y-6 sm:space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-accent-pink to-accent-gold bg-clip-text text-transparent">
                Visit Our Store
              </h2>

              {/* Rating */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-6 p-3 sm:p-4 bg-accent-gold/5 rounded-xl border border-accent-gold/10">
                <div className="flex items-center gap-1 text-accent-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill={i < Math.floor(storeInfo.rating) ? 'currentColor' : 'none'} />
                  ))}
                </div>
                <span className="font-bold text-lg">{storeInfo.rating}</span>
                <span className="text-secondary text-sm">({storeInfo.reviews}+ reviews on Google)</span>
              </div>

              {/* Address */}
              <div className="flex gap-4 mb-5">
                <div className="w-10 h-10 bg-accent-pink/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-accent-pink" size={20} />
                </div>
                <div>
                  <p className="font-semibold mb-1">Address</p>
                  <p className="text-secondary text-sm leading-relaxed">{storeInfo.address}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 mb-5">
                <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="text-green-400" size={20} />
                </div>
                <div>
                  <p className="font-semibold mb-1">Phone</p>
                  {storeInfo.phones.map((phone, i) => (
                    <a key={i} href={`tel:${phone.replace(/-/g, '')}`} className="block text-secondary text-sm hover:text-white transition-colors">
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4 mb-5">
                <div className="w-10 h-10 bg-accent-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="text-accent-gold" size={20} />
                </div>
                <div>
                  <p className="font-semibold mb-2">Operating Hours</p>
                  {hours.map((h, i) => (
                    <div key={i} className="flex justify-between text-sm mb-1 gap-4">
                      <span className="text-secondary whitespace-nowrap">{h.day}</span>
                      <span className="text-white font-medium whitespace-nowrap">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
              <a
                href="tel:+919047512640"
                className="flex items-center justify-center gap-2 py-3 px-4 bg-green-600/20 border border-green-500/30 rounded-xl text-green-400 text-sm font-semibold hover:bg-green-600/30 transition-all"
              >
                <Phone size={16} /> Call Now
              </a>
              <a
                href="https://wa.me/919047512640"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 bg-green-500/20 border border-green-400/30 rounded-xl text-green-300 text-sm font-semibold hover:bg-green-500/30 transition-all"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
              <a
                href={storeInfo.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 bg-accent-pink/20 border border-accent-pink/30 rounded-xl text-accent-pink text-sm font-semibold hover:bg-accent-pink/30 transition-all"
              >
                <Navigation size={16} className="w-[14px] h-[14px] sm:w-[16px] sm:h-[16px]" /> Directions
              </a>
            </div>

            {/* Instagram */}
            <a
              href={storeInfo.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-600/10 to-pink-500/10 border border-purple-500/20 rounded-xl hover:from-purple-600/20 hover:to-pink-500/20 transition-all group"
            >
              <Instagram className="text-pink-400" size={22} />
              <div className="flex-1">
                <p className="font-semibold text-sm">Follow us on Instagram</p>
                <p className="text-secondary text-xs">@abdularavin</p>
              </div>
              <ChevronRight className="text-secondary group-hover:text-white transition-colors" size={18} />
            </a>
          </div>

          {/* Right: Google Map */}
          <div className="glass-card rich-card p-4 flex flex-col">
            <h3 className="text-lg font-bold mb-4 px-4 pt-2">Our Location</h3>
            <div className="flex-1 rounded-xl overflow-hidden min-h-[280px] sm:min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!4v1778895922295!6m8!1m7!1ss-fQy7ZLlLgtPDW7O_KxCA!2m2!1d9.33667668563323!2d77.77088764723497!3f101.89201198864664!4f-4.941296993407647!5f0.7820865974627469"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '280px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="S. Ajith Pyro Park Virtual Tour"
                className="rounded-xl"
              ></iframe>
            </div>
            <a
              href={storeInfo.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 mt-4 py-3 text-accent-gold text-sm font-semibold hover:text-white transition-colors"
            >
              <MapPin size={16} /> Open in Google Maps <ChevronRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <div className="glass-card rich-card p-5 sm:p-8 md:p-12">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Our Story</h2>
          <div className="space-y-4 text-secondary leading-relaxed">
            <p>
              Founded in <strong className="text-white">2023</strong>, <strong className="text-white">S. Ajith Pyro Park</strong> was born out of a passion to bring the finest quality fireworks from the heart of India's cracker capital — <strong className="text-white">Sivakasi, Tamil Nadu</strong> — directly to celebration lovers across the nation.
            </p>
            <p>
              Located on the <strong className="text-white">Sivakasi to Vembakottai Road</strong>, our store offers an unmatched collection of over <strong className="text-white">500+ varieties</strong> of fireworks including sky shots, ground chakras, sparklers, fancy crackers, gift boxes, and special combo packs — all at factory-direct wholesale prices.
            </p>
            <p>
              We pride ourselves on quality, safety, and customer satisfaction. Every product in our store undergoes stringent quality checks and is sourced from PESO-licensed manufacturers. Whether it's Diwali, a wedding celebration, or a New Year's party, Ajith Pyro Park ensures your celebrations are brighter, louder, and more colorful.
            </p>
            <p>
              Our commitment to offering <strong className="text-white">up to 60% off on MRP</strong>, combined with free delivery on bulk orders and a hassle-free shopping experience, has made us a trusted name among fireworks enthusiasts. Visit us today or shop online!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutStorePage;
