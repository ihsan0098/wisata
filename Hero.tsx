import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { MapPin, Compass } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1750236837562-cd8e030f1038?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHZpbGxhZ2UlMjBsYW5kc2NhcGUlMjBzdW5zZXQlMjBwYW5vcmFtYXxlbnwxfHx8fDE3NTY1NTYyNjN8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Panorama Desa Silungkang Oso"
          className="w-full h-full object-cover"
        />
        {/* Overlay with songket gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#2f7a4f]/20 to-[#c0882b]/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        {/* Ornamental accent */}
        <div className="mb-6 flex justify-center">
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#c0882b] to-transparent rounded-full"></div>
        </div>

        {/* Main title with elegant serif font */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight">
          <span className="block font-serif text-shadow-lg">Destinasi Wisata</span>
          <span className="block font-serif text-[#c0882b] text-shadow-lg gradient-text">Silungkang Oso</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl lg:text-2xl mb-8 text-gray-100 max-w-2xl mx-auto leading-relaxed">
          Eksplorasi Alam, Budaya, dan Ekonomi Kreatif di Sawahlunto
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-[#2f7a4f] hover:bg-[#245a3a] text-white px-8 py-4 text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            <Compass className="mr-2 h-5 w-5" />
            Jelajahi Destinasi
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-[#c0882b] text-[#c0882b] hover:bg-[#c0882b] hover:text-white px-8 py-4 text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 bg-white/90 backdrop-blur-sm"
          >
            <MapPin className="mr-2 h-5 w-5" />
            Buka Peta
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#c0882b] rounded-full flex justify-center">
            <div className="w-1 h-3 bg-[#c0882b] rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 border border-[#c0882b]/30 rounded-full animate-spin-slow"></div>
      <div className="absolute bottom-20 right-10 w-16 h-16 border border-[#2f7a4f]/30 rounded-full animate-float"></div>
    </section>
  );
}