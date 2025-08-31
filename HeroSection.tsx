import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  type: 'destinasi' | 'budaya';
}

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: HeroSlide[] = [
    {
      id: 1,
      title: 'Goa Kelambu',
      subtitle: 'Keajaiban Alam Tersembunyi',
      description: 'Jelajahi keindahan goa alami dengan stalaktit dan stalagmit yang memukau di jantung Silungkang Oso.',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      type: 'destinasi'
    },
    {
      id: 2,
      title: 'Camping Ground Guak Kumbuah Village',
      subtitle: 'Pengalaman Berkemah di Alam',
      description: 'Nikmati malam berbintang dengan fasilitas camping yang nyaman di tengah panorama alam yang indah.',
      image: 'https://images.unsplash.com/photo-1571863533956-01c88e79957e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      type: 'destinasi'
    },
    {
      id: 3,
      title: 'Kolam Renang Mudiak Lugha',
      subtitle: 'Kesegaran Air Pegunungan',
      description: 'Berendam dalam kesegaran air alami pegunungan dengan pemandangan yang menyejukkan mata.',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      type: 'destinasi'
    },
    {
      id: 4,
      title: 'Talempong Batuang',
      subtitle: 'Harmoni Budaya Minangkabau',
      description: 'Saksikan pertunjukan musik tradisional Talempong Batuang yang memukau dan penuh makna.',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      type: 'budaya'
    },
    {
      id: 5,
      title: 'Batu Runcing',
      subtitle: 'Formasi Batuan Spektakuler',
      description: 'Saksikan keunikan formasi batu alam yang menjulang tinggi, spot foto terbaik di Silungkang Oso.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      type: 'destinasi'
    },
    {
      id: 6,
      title: 'Seni Randai',
      subtitle: 'Warisan Budaya Tak Ternilai',
      description: 'Menikmati pertunjukan seni Randai yang kaya akan cerita dan nilai-nilai luhur budaya Minang.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      type: 'budaya'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section id="beranda" className="relative h-screen overflow-hidden">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <ImageWithFallback
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-red-900/70 via-green-900/50 to-blue-900/70"></div>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white">
          <div className="mb-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm transition-all duration-500 ${
              slides[currentSlide].type === 'destinasi' 
                ? 'bg-emerald-600/80 text-emerald-100 shadow-lg' 
                : 'bg-orange-600/80 text-orange-100 shadow-lg'
            }`}>
              {slides[currentSlide].type === 'destinasi' ? '🏞️ Destinasi Wisata' : '🎭 Budaya & Tradisi'}
            </span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-yellow-400 drop-shadow-2xl animate-fade-in-up gradient-text" style={{ animationDelay: '0.4s' }}>
            {slides[currentSlide].title}
          </h2>
          
          <h3 className="text-2xl md:text-3xl mb-6 text-yellow-200 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            {slides[currentSlide].subtitle}
          </h3>
          
          <p className="text-lg md:text-xl mb-8 text-gray-200 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            {slides[currentSlide].description}
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: '1s' }}>
            <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold transform hover:scale-105 hover:shadow-xl transition-all duration-300 hover-lift">
              <MapPin className="mr-2" size={20} />
              Jelajahi Destinasi
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-black backdrop-blur-sm glass-effect transform hover:scale-105 transition-all duration-300">
              <Play className="mr-2" size={20} />
              Tonton Video
            </Button>
          </div>

          {/* Floating Statistics */}
          <div className="mt-12 grid grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
            <div className="text-center glass-effect p-4 rounded-lg hover-lift">
              <div className="text-2xl font-bold text-yellow-400">50+</div>
              <div className="text-sm text-gray-300">Destinasi</div>
            </div>
            <div className="text-center glass-effect p-4 rounded-lg hover-lift">
              <div className="text-2xl font-bold text-yellow-400">1000+</div>
              <div className="text-sm text-gray-300">Pengunjung</div>
            </div>
            <div className="text-center glass-effect p-4 rounded-lg hover-lift">
              <div className="text-2xl font-bold text-yellow-400">4.8</div>
              <div className="text-sm text-gray-300">Rating</div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute right-10 top-1/2 transform -translate-y-1/2 hidden xl:block">
          <div className="space-y-6">
            <div className="w-16 h-16 bg-yellow-400/20 rounded-full flex items-center justify-center animate-float" style={{ animationDelay: '0s' }}>
              <span className="text-2xl">🏔️</span>
            </div>
            <div className="w-12 h-12 bg-green-400/20 rounded-full flex items-center justify-center animate-float" style={{ animationDelay: '2s' }}>
              <span className="text-xl">🌿</span>
            </div>
            <div className="w-20 h-20 bg-blue-400/20 rounded-full flex items-center justify-center animate-float" style={{ animationDelay: '4s' }}>
              <span className="text-3xl">💫</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-200 z-20"
      >
        <ChevronLeft size={24} />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-200 z-20"
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-200 ${
              index === currentSlide ? 'bg-yellow-400 scale-125' : 'bg-white/50 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </section>
  );
}