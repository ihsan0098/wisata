import { Users, MapPin, Target, Eye, Heart } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ProfileSection() {
  return (
    <section id="profil" className="py-20 bg-gradient-to-b from-green-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-green-900 mb-4">Profil Desa Wisata Silungkang Oso</h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Mengenal lebih dekat sejarah, geografis, dan visi misi desa wisata yang berkelanjutan
          </p>
        </div>

        {/* Sejarah Desa */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div>
            <h3 className="text-3xl font-bold text-green-900 mb-6">Sejarah Singkat</h3>
            <div className="prose prose-lg text-gray-700">
              <p className="mb-4">
                Desa Silungkang Oso merupakan salah satu desa di Kecamatan Silungkang, Kota Sawahlunto, 
                Sumatera Barat yang kaya akan warisan budaya dan keindahan alam. Nama "Silungkang" sendiri 
                berasal dari bahasa Minangkabau yang berarti "tempat yang dilindungi".
              </p>
              <p className="mb-4">
                Sejak zaman dahulu, desa ini dikenal sebagai pusat kerajinan songket dan berbagai seni 
                budaya Minangkabau. Masyarakat desa memiliki tradisi turun-temurun dalam melestarikan 
                seni Talempong Batuang dan pertunjukan Randai.
              </p>
              <p>
                Pada tahun 2025, melalui program PPK Ormawa UKFF UNP, desa ini mulai dikembangkan 
                sebagai desa wisata berkelanjutan dengan fokus pada digitalisasi wisata dan 
                pemberdayaan ekonomi kreatif masyarakat. Kolaborasi ini membawa perubahan signifikan 
                dalam pengembangan infrastruktur wisata dan promosi budaya lokal.
              </p>
            </div>
          </div>
          
          <div className="space-y-4">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop"
              alt="Pemandangan Desa Silungkang Oso"
              className="w-full h-64 object-cover rounded-lg shadow-lg"
            />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600&h=300&fit=crop"
              alt="Aktivitas Budaya Desa"
              className="w-full h-48 object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>

        {/* Kondisi Geografis */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-20">
          <h3 className="text-3xl font-bold text-green-900 mb-8 text-center">Kondisi Geografis</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-green-200">
              <CardContent className="p-6 text-center">
                <MapPin className="mx-auto text-green-600 mb-4" size={40} />
                <h4 className="font-semibold text-green-900 mb-2">Lokasi</h4>
                <p className="text-gray-600 text-sm">Kec. Silungkang, Kota Sawahlunto, Sumatera Barat</p>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardContent className="p-6 text-center">
                <div className="text-green-600 mb-4 text-3xl">⛰️</div>
                <h4 className="font-semibold text-green-900 mb-2">Ketinggian</h4>
                <p className="text-gray-600 text-sm">650-800 mdpl</p>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardContent className="p-6 text-center">
                <div className="text-green-600 mb-4 text-3xl">🌡️</div>
                <h4 className="font-semibold text-green-900 mb-2">Iklim</h4>
                <p className="text-gray-600 text-sm">Tropis dengan suhu 22-28°C</p>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardContent className="p-6 text-center">
                <div className="text-green-600 mb-4 text-3xl">🌿</div>
                <h4 className="font-semibold text-green-900 mb-2">Topografi</h4>
                <p className="text-gray-600 text-sm">Berbukit dengan lembah hijau</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Visi Misi */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <Card className="bg-gradient-to-br from-green-600 to-blue-600 text-white">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Eye className="mr-3" size={32} />
                <h3 className="text-2xl font-bold">Visi</h3>
              </div>
              <p className="text-lg leading-relaxed">
                Menjadikan Desa Silungkang Oso sebagai destinasi wisata berkelanjutan yang 
                melestarikan budaya lokal, mengembangkan ekonomi kreatif masyarakat, dan 
                memberikan pengalaman wisata yang autentik dan berkesan.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-600 to-red-600 text-white">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Target className="mr-3" size={32} />
                <h3 className="text-2xl font-bold">Misi</h3>
              </div>
              <ul className="space-y-3 text-lg">
                <li className="flex items-start">
                  <Heart className="mr-2 mt-1 flex-shrink-0" size={20} />
                  <span>Melestarikan dan mempromosikan budaya Minangkabau</span>
                </li>
                <li className="flex items-start">
                  <Heart className="mr-2 mt-1 flex-shrink-0" size={20} />
                  <span>Mengembangkan UMKM dan ekonomi kreatif lokal</span>
                </li>
                <li className="flex items-start">
                  <Heart className="mr-2 mt-1 flex-shrink-0" size={20} />
                  <span>Meningkatkan kesejahteraan masyarakat melalui pariwisata</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Struktur Pokdarwis */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-3xl font-bold text-green-900 mb-8 text-center">Struktur Pokdarwis</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-blue-200">
              <CardContent className="p-6 text-center">
                <Users className="mx-auto text-blue-600 mb-4" size={40} />
                <h4 className="font-semibold text-blue-900 mb-2">Ketua Pokdarwis</h4>
                <p className="text-gray-600">Bapak Ahmad Ridwan</p>
                <p className="text-sm text-gray-500">Koordinator umum kegiatan wisata</p>
              </CardContent>
            </Card>

            <Card className="border-blue-200">
              <CardContent className="p-6 text-center">
                <Users className="mx-auto text-blue-600 mb-4" size={40} />
                <h4 className="font-semibold text-blue-900 mb-2">Sekretaris</h4>
                <p className="text-gray-600">Ibu Siti Aminah</p>
                <p className="text-sm text-gray-500">Administrasi dan dokumentasi</p>
              </CardContent>
            </Card>

            <Card className="border-blue-200">
              <CardContent className="p-6 text-center">
                <Users className="mx-auto text-blue-600 mb-4" size={40} />
                <h4 className="font-semibold text-blue-900 mb-2">Bendahara</h4>
                <p className="text-gray-600">Bapak Yusuf Hakim</p>
                <p className="text-sm text-gray-500">Pengelolaan keuangan</p>
              </CardContent>
            </Card>

            <Card className="border-blue-200">
              <CardContent className="p-6 text-center">
                <Users className="mx-auto text-blue-600 mb-4" size={40} />
                <h4 className="font-semibold text-blue-900 mb-2">Divisi Atraksi</h4>
                <p className="text-gray-600">Ibu Ratna Dewi</p>
                <p className="text-sm text-gray-500">Pertunjukan budaya dan event</p>
              </CardContent>
            </Card>

            <Card className="border-blue-200">
              <CardContent className="p-6 text-center">
                <Users className="mx-auto text-blue-600 mb-4" size={40} />
                <h4 className="font-semibold text-blue-900 mb-2">Divisi Promosi</h4>
                <p className="text-gray-600">Bapak Andi Pratama</p>
                <p className="text-sm text-gray-500">Pemasaran dan media sosial</p>
              </CardContent>
            </Card>

            <Card className="border-blue-200">
              <CardContent className="p-6 text-center">
                <Users className="mx-auto text-blue-600 mb-4" size={40} />
                <h4 className="font-semibold text-blue-900 mb-2">Divisi UMKM</h4>
                <p className="text-gray-600">Ibu Fitri Handayani</p>
                <p className="text-sm text-gray-500">Pembinaan ekonomi kreatif</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}