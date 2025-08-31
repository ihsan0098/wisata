import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { 
  Map, 
  Navigation, 
  MapPin, 
  Route,
  Compass,
  Phone
} from 'lucide-react';

export function MapSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#c0882b] rounded-full mb-6">
            <Map className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#2f7a4f] mb-4">
            Peta Wisata Interaktif
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Jelajahi lokasi semua destinasi wisata dan temukan rute terbaik menuju tempat yang ingin Anda kunjungi
          </p>
        </div>

        {/* Map Container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Area */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden shadow-xl border-0">
              <div className="relative">
                {/* Map Placeholder - In real implementation, this would be Google Maps embed */}
                <div className="h-96 bg-gradient-to-br from-green-100 to-blue-100 relative overflow-hidden">
                  {/* Map simulation */}
                  <div className="absolute inset-0 bg-gradient-to-br from-green-200/50 to-blue-200/50"></div>
                  
                  {/* Simulated pins */}
                  <div className="absolute top-1/4 left-1/3 w-6 h-6 bg-[#c0882b] rounded-full border-4 border-white shadow-lg animate-bounce" style={{ animationDelay: '0s' }}></div>
                  <div className="absolute top-1/2 right-1/4 w-6 h-6 bg-[#2f7a4f] rounded-full border-4 border-white shadow-lg animate-bounce" style={{ animationDelay: '0.5s' }}></div>
                  <div className="absolute bottom-1/3 left-1/2 w-6 h-6 bg-[#c0882b] rounded-full border-4 border-white shadow-lg animate-bounce" style={{ animationDelay: '1s' }}></div>
                  <div className="absolute top-1/3 right-1/3 w-6 h-6 bg-[#2f7a4f] rounded-full border-4 border-white shadow-lg animate-bounce" style={{ animationDelay: '1.5s' }}></div>
                  <div className="absolute bottom-1/4 left-1/4 w-6 h-6 bg-[#c0882b] rounded-full border-4 border-white shadow-lg animate-bounce" style={{ animationDelay: '2s' }}></div>
                  <div className="absolute top-2/3 right-1/2 w-6 h-6 bg-[#2f7a4f] rounded-full border-4 border-white shadow-lg animate-bounce" style={{ animationDelay: '2.5s' }}></div>
                  
                  {/* Map overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl p-8 shadow-xl text-center">
                      <Map className="w-12 h-12 text-[#2f7a4f] mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-[#2f7a4f] mb-2">Peta Interaktif</h3>
                      <p className="text-gray-600 mb-4">
                        Klik tombol di bawah untuk membuka peta lengkap dengan navigasi GPS
                      </p>
                      <Button className="bg-[#c0882b] hover:bg-[#a07324] text-white">
                        <Navigation className="w-4 h-4 mr-2" />
                        Buka Peta Lengkap
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="shadow-lg border-0">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-[#2f7a4f] mb-4 flex items-center">
                  <Route className="w-5 h-5 mr-2" />
                  Aksi Cepat
                </h3>
                <div className="space-y-3">
                  <Button className="w-full justify-start bg-white border-2 border-[#2f7a4f] text-[#2f7a4f] hover:bg-[#2f7a4f] hover:text-white transition-all duration-300">
                    <MapPin className="w-4 h-4 mr-2" />
                    Lihat Semua Pin
                  </Button>
                  <Button className="w-full justify-start bg-white border-2 border-[#c0882b] text-[#c0882b] hover:bg-[#c0882b] hover:text-white transition-all duration-300">
                    <Navigation className="w-4 h-4 mr-2" />
                    Dapatkan Rute
                  </Button>
                  <Button className="w-full justify-start bg-white border-2 border-gray-400 text-gray-600 hover:bg-gray-400 hover:text-white transition-all duration-300">
                    <Compass className="w-4 h-4 mr-2" />
                    Lokasi Terdekat
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Map Legend */}
            <Card className="shadow-lg border-0">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-[#2f7a4f] mb-4">
                  Keterangan Peta
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-[#c0882b] rounded-full border-2 border-white shadow-sm"></div>
                    <span className="text-sm text-gray-600">Wisata Alam</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-[#2f7a4f] rounded-full border-2 border-white shadow-sm"></div>
                    <span className="text-sm text-gray-600">Wisata Petualangan</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-sm"></div>
                    <span className="text-sm text-gray-600">Wisata Air</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card className="shadow-lg border-0 bg-gradient-to-br from-[#2f7a4f] to-[#1B4D3E] text-white">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <Phone className="w-5 h-5 mr-2" />
                  Butuh Bantuan?
                </h3>
                <p className="text-gray-100 mb-4 text-sm">
                  Hubungi pemandu wisata kami untuk informasi rute dan petunjuk arah.
                </p>
                <Button className="w-full bg-[#c0882b] hover:bg-[#a07324] text-white border-0">
                  <Phone className="w-4 h-4 mr-2" />
                  Hubungi Pemandu
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-[#2f7a4f]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <MapPin className="w-6 h-6 text-[#2f7a4f]" />
              </div>
              <h4 className="font-semibold text-[#2f7a4f] mb-2">6 Destinasi Unggulan</h4>
              <p className="text-sm text-gray-600">Berbagai pilihan wisata alam dan petualangan</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#c0882b]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Route className="w-6 h-6 text-[#c0882b]" />
              </div>
              <h4 className="font-semibold text-[#2f7a4f] mb-2">Rute Terintegrasi</h4>
              <p className="text-sm text-gray-600">Navigasi GPS untuk perjalanan yang mudah</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Compass className="w-6 h-6 text-blue-500" />
              </div>
              <h4 className="font-semibold text-[#2f7a4f] mb-2">Pemandu Berpengalaman</h4>
              <p className="text-sm text-gray-600">Siap membantu perjalanan wisata Anda</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}