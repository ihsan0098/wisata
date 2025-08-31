import { 
  Facebook, 
  Instagram, 
  Youtube, 
  Phone, 
  Mail, 
  MapPin,
  Users,
  Mountain,
  Ruler
} from 'lucide-react';
import { Button } from './ui/button';

export function SiteFooter() {
  return (
    <footer className="bg-gradient-to-br from-[#1B4D3E] via-[#2f7a4f] to-[#1B4D3E] text-white">
      {/* Ornamental border */}
      <div className="h-1 bg-gradient-to-r from-[#c0882b] via-[#D4AF37] to-[#c0882b]"></div>
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            {/* Logo/Icon placeholder with songket pattern */}
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#c0882b] to-[#D4AF37] rounded-xl flex items-center justify-center mr-4 relative overflow-hidden">
                {/* Songket pattern simulation */}
                <div className="absolute inset-0 opacity-30">
                  <div className="w-full h-full bg-gradient-to-br from-white/20 to-transparent"></div>
                  <div className="absolute top-1 left-1 w-2 h-2 bg-white/40 rounded-full"></div>
                  <div className="absolute bottom-1 right-1 w-2 h-2 bg-white/40 rounded-full"></div>
                  <div className="absolute top-1 right-1 w-1 h-1 bg-white/60 rounded-full"></div>
                  <div className="absolute bottom-1 left-1 w-1 h-1 bg-white/60 rounded-full"></div>
                </div>
                <Mountain className="w-8 h-8 text-white relative z-10" />
              </div>
              <div>
                <h3 className="text-2xl font-serif text-[#c0882b] mb-1">Silungkang Oso</h3>
                <p className="text-sm text-gray-300">Desa Wisata</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Desa Wisata Silungkang Oso menawarkan pengalaman wisata alam yang memukau dengan 
              kekayaan budaya Minangkabau dan keindahan alam pegunungan Sawahlunto yang menawan.
            </p>

            {/* Village Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm">
                <Ruler className="w-4 h-4 text-[#c0882b]" />
                <div>
                  <p className="text-gray-300">Luas</p>
                  <p className="font-semibold">15.2 km²</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="w-4 h-4 text-[#c0882b]" />
                <div>
                  <p className="text-gray-300">Penduduk</p>
                  <p className="font-semibold">2,340 jiwa</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mountain className="w-4 h-4 text-[#c0882b]" />
                <div>
                  <p className="text-gray-300">Ketinggian</p>
                  <p className="font-semibold">750 mdpl</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <p className="text-sm text-gray-300 mb-3">Ikuti kami di:</p>
              <div className="flex gap-3">
                <Button 
                  size="sm" 
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#c0882b] text-white border-0 p-0 transition-all duration-300 hover:scale-110"
                >
                  <Facebook className="w-4 h-4" />
                </Button>
                <Button 
                  size="sm" 
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#c0882b] text-white border-0 p-0 transition-all duration-300 hover:scale-110"
                >
                  <Instagram className="w-4 h-4" />
                </Button>
                <Button 
                  size="sm" 
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#c0882b] text-white border-0 p-0 transition-all duration-300 hover:scale-110"
                >
                  <Youtube className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-semibold mb-6 text-[#c0882b]">Kontak</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#c0882b] mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="text-gray-300">Alamat:</p>
                  <p>Desa Silungkang Oso, Kec. Silungkang</p>
                  <p>Kota Sawahlunto, Sumatera Barat</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#c0882b] flex-shrink-0" />
                <div className="text-sm">
                  <p className="text-gray-300">Telepon:</p>
                  <p>+62 754-12345</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#c0882b] flex-shrink-0" />
                <div className="text-sm">
                  <p className="text-gray-300">Email:</p>
                  <p>info@silungkangoso.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-6 text-[#c0882b]">Tautan Cepat</h4>
            <div className="space-y-3">
              <a href="#" className="block text-sm text-gray-300 hover:text-[#c0882b] transition-colors">
                Tentang Desa
              </a>
              <a href="#" className="block text-sm text-gray-300 hover:text-[#c0882b] transition-colors">
                Destinasi Wisata
              </a>
              <a href="#" className="block text-sm text-gray-300 hover:text-[#c0882b] transition-colors">
                Paket Wisata
              </a>
              <a href="#" className="block text-sm text-gray-300 hover:text-[#c0882b] transition-colors">
                Ekonomi Kreatif
              </a>
              <a href="#" className="block text-sm text-gray-300 hover:text-[#c0882b] transition-colors">
                Budaya & Event
              </a>
              <a href="#" className="block text-sm text-gray-300 hover:text-[#c0882b] transition-colors">
                Galeri
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-300 text-center md:text-left">
              <p>&copy; 2025 Desa Wisata Silungkang Oso. Seluruh hak cipta dilindungi.</p>
              <p className="mt-1">
                PPK Ormawa UKFF UNP 2025 | 
                <span className="text-[#c0882b] ml-1">Website ini dikembangkan untuk digitalisasi wisata desa.</span>
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <span>Powered by</span>
              <span className="text-[#c0882b] font-semibold">Figma Make</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative bottom accent */}
      <div className="h-2 bg-gradient-to-r from-[#c0882b] via-[#D4AF37] via-[#C0C0C0] via-[#B87333] to-[#c0882b]"></div>
    </footer>
  );
}