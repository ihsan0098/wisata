import { Clock, Users, MapPin, Camera, Star, Calendar, Check } from 'lucide-react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TourPackage {
  id: number;
  name: string;
  duration: string;
  groupSize: string;
  price: {
    adult: string;
    child: string;
  };
  description: string;
  image: string;
  highlights: string[];
  includes: string[];
  schedule: {
    time: string;
    activity: string;
  }[];
  difficulty: 'Mudah' | 'Sedang' | 'Menantang';
  rating: number;
  isRecommended?: boolean;
}

export function TourPackagesSection() {
  const packages: TourPackage[] = [
    {
      id: 1,
      name: 'Paket Petualangan Alam',
      duration: '2 Hari 1 Malam',
      groupSize: '10-20 Orang',
      price: {
        adult: 'Rp 450.000',
        child: 'Rp 350.000'
      },
      description: 'Jelajahi keindahan alam Silungkang Oso dengan camping di Guak Kumbuah Village, eksplorasi Goa Kelambu, dan sunrise di Batu Runcing.',
      image: 'https://images.unsplash.com/photo-1571863533956-01c88e79957e?w=600&h=400&fit=crop',
      highlights: ['Camping di Guak Kumbuah Village', 'Eksplorasi Goa Kelambu', 'Sunrise di Batu Runcing', 'Berenang di Mudiak Lugha'],
      includes: ['Penginapan camping', 'Makan 3x', 'Tour guide', 'Peralatan camping', 'Asuransi perjalanan', 'Dokumentasi'],
      schedule: [
        { time: '07:00', activity: 'Penjemputan dan persiapan' },
        { time: '09:00', activity: 'Eksplorasi Goa Kelambu' },
        { time: '12:00', activity: 'Makan siang & istirahat' },
        { time: '15:00', activity: 'Setup camping di Guak Kumbuah' },
        { time: '19:00', activity: 'Makan malam & api unggun' },
        { time: '05:30', activity: 'Sunrise hunting di Batu Runcing' },
        { time: '08:00', activity: 'Sarapan & berenang di Mudiak Lugha' },
        { time: '12:00', activity: 'Makan siang & persiapan pulang' }
      ],
      difficulty: 'Sedang',
      rating: 4.8,
      isRecommended: true
    },
    {
      id: 2,
      name: 'Paket Wisata Budaya',
      duration: '1 Hari',
      groupSize: '15-30 Orang',
      price: {
        adult: 'Rp 200.000',
        child: 'Rp 150.000'
      },
      description: 'Mengenal lebih dalam budaya Minangkabau melalui pertunjukan Talempong Batuang, workshop tenun songket, dan wisata kuliner.',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop',
      highlights: ['Pertunjukan Talempong Batuang', 'Workshop tenun songket', 'Wisata kuliner tradisional', 'Kunjungan ke Pojok Budaya'],
      includes: ['Makan siang tradisional', 'Workshop fee', 'Suvenir songket mini', 'Tour guide budaya', 'Dokumentasi', 'Welcome drink'],
      schedule: [
        { time: '08:00', activity: 'Penjemputan & welcome drink' },
        { time: '09:00', activity: 'Tour Pojok Budaya Silungkang' },
        { time: '10:30', activity: 'Workshop tenun songket' },
        { time: '12:00', activity: 'Makan siang menu tradisional' },
        { time: '14:00', activity: 'Pertunjukan Talempong Batuang' },
        { time: '15:30', activity: 'Wisata kuliner & belanja suvenir' },
        { time: '17:00', activity: 'Selesai & persiapan pulang' }
      ],
      difficulty: 'Mudah',
      rating: 4.7
    },
    {
      id: 3,
      name: 'Paket Family Fun',
      duration: '1 Hari',
      groupSize: '5-15 Orang',
      price: {
        adult: 'Rp 175.000',
        child: 'Rp 125.000'
      },
      description: 'Paket wisata keluarga yang cocok untuk anak-anak dengan aktivitas berenang, piknik, dan edukasi alam yang menyenangkan.',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop',
      highlights: ['Berenang di Kolam Mudiak Lugha', 'Piknik di area hijau', 'Edukasi alam untuk anak', 'Games keluarga'],
      includes: ['Tiket masuk kolam renang', 'Makan siang keluarga', 'Snack anak', 'Peralatan games', 'Foto keluarga', 'Tour guide ramah anak'],
      schedule: [
        { time: '08:00', activity: 'Penjemputan keluarga' },
        { time: '09:00', activity: 'Berenang di Kolam Mudiak Lugha' },
        { time: '10:30', activity: 'Games keluarga & edukasi alam' },
        { time: '12:00', activity: 'Makan siang bersama' },
        { time: '14:00', activity: 'Piknik di area hijau' },
        { time: '15:30', activity: 'Foto keluarga & santai' },
        { time: '16:30', activity: 'Persiapan pulang' }
      ],
      difficulty: 'Mudah',
      rating: 4.6
    },
    {
      id: 4,
      name: 'Paket Adventure Extreme',
      duration: '3 Hari 2 Malam',
      groupSize: '8-15 Orang',
      price: {
        adult: 'Rp 750.000',
        child: 'Rp 600.000'
      },
      description: 'Paket petualangan ekstrem untuk pencinta tantangan dengan hiking, caving, dan survival camping di alam bebas.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
      highlights: ['Hiking ke puncak tertinggi', 'Cave exploration mendalam', 'Survival camping', 'Rock climbing'],
      includes: ['Camping gear lengkap', 'Makan 7x', 'Guide berpengalaman', 'Peralatan safety', 'Asuransi khusus', 'Sertifikat adventure'],
      schedule: [
        { time: '06:00', activity: 'Briefing & persiapan equipment' },
        { time: '07:00', activity: 'Hiking menuju base camp' },
        { time: '12:00', activity: 'Setup camp & makan siang' },
        { time: '15:00', activity: 'Rock climbing training' },
        { time: '19:00', activity: 'Survival cooking & camp fire' },
        { time: '05:00', activity: 'Cave exploration ekstrem' },
        { time: '10:00', activity: 'Hiking ke puncak tertinggi' },
        { time: '15:00', activity: 'Descent & penutupan' }
      ],
      difficulty: 'Menantang',
      rating: 4.9
    },
    {
      id: 5,
      name: 'Paket Edukasi UMKM',
      duration: '1 Hari',
      groupSize: '10-25 Orang',
      price: {
        adult: 'Rp 250.000',
        child: 'Rp 200.000'
      },
      description: 'Program edukasi tentang ekonomi kreatif dan UMKM lokal dengan kunjungan ke sentra produksi dan workshop praktek.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop',
      highlights: ['Kunjungi sentra tenun songket', 'Workshop kerajinan kayu', 'Belajar olahan kayu manis', 'Networking dengan pengrajin'],
      includes: ['Workshop fee', 'Makan siang tradisional', 'Kit kerajinan', 'Produk UMKM sample', 'Sertifikat workshop', 'Networking session'],
      schedule: [
        { time: '08:00', activity: 'Registrasi & opening' },
        { time: '09:00', activity: 'Kunjungan sentra tenun songket' },
        { time: '10:30', activity: 'Workshop kerajinan kayu' },
        { time: '12:00', activity: 'Makan siang & networking' },
        { time: '14:00', activity: 'Belajar olahan kayu manis' },
        { time: '15:30', activity: 'Sharing session dengan pengrajin' },
        { time: '16:30', activity: 'Penutupan & pemberian sertifikat' }
      ],
      difficulty: 'Mudah',
      rating: 4.5
    },
    {
      id: 6,
      name: 'Paket Romantic Getaway',
      duration: '2 Hari 1 Malam',
      groupSize: '2-4 Orang',
      price: {
        adult: 'Rp 650.000',
        child: '-'
      },
      description: 'Paket romantis untuk pasangan dengan sunset dinner, glamping, dan aktivitas berdua di tengah alam yang indah.',
      image: 'https://images.unsplash.com/photo-1471115853179-bb1d604434e0?w=600&h=400&fit=crop',
      highlights: ['Glamping romantis', 'Sunset dinner di Batu Runcing', 'Couple spa tradisional', 'Foto prewedding'],
      includes: ['Glamping accommodation', 'Romantic dinner', 'Couple spa treatment', 'Professional photographer', 'Flower arrangement', 'Welcome champagne'],
      schedule: [
        { time: '14:00', activity: 'Check-in glamping & welcome drink' },
        { time: '16:00', activity: 'Couple spa treatment' },
        { time: '18:00', activity: 'Sunset dinner di Batu Runcing' },
        { time: '20:00', activity: 'Romantic evening at camp' },
        { time: '07:00', activity: 'Sunrise breakfast' },
        { time: '09:00', activity: 'Foto session couple' },
        { time: '11:00', activity: 'Check-out & farewell' }
      ],
      difficulty: 'Mudah',
      rating: 4.9
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Mudah': return 'bg-green-100 text-green-800';
      case 'Sedang': return 'bg-yellow-100 text-yellow-800';
      case 'Menantang': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="paket-wisata" className="py-20 bg-gradient-to-b from-indigo-50 to-purple-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-indigo-900 mb-4">Paket Wisata</h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Pilih paket wisata yang sesuai dengan preferensi dan kebutuhan Anda untuk pengalaman tak terlupakan di Silungkang Oso
          </p>
        </div>

        {/* Featured Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl text-white p-8 mb-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">Promo Spesial Akhir Tahun!</h3>
              <p className="text-xl mb-6">
                Dapatkan diskon hingga 25% untuk semua paket wisata. Berlaku untuk booking sebelum 31 Desember 2024.
              </p>
              <div className="flex flex-wrap gap-3">
                <Badge className="bg-white/20 text-white">Diskon 25%</Badge>
                <Badge className="bg-white/20 text-white">Free Dokumentasi</Badge>
                <Badge className="bg-white/20 text-white">Cashback 50k</Badge>
              </div>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1590736969955-71cc94901144?w=500&h=350&fit=crop"
                alt="Promo Paket Wisata"
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <Card key={pkg.id} className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group relative hover-lift transform hover:scale-105">
              {pkg.isRecommended && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge className="bg-yellow-500 text-black">
                    <Star className="mr-1" size={12} />
                    Rekomendasi
                  </Badge>
                </div>
              )}

              <div className="relative">
                <ImageWithFallback
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <Badge className={getDifficultyColor(pkg.difficulty)}>
                    {pkg.difficulty}
                  </Badge>
                </div>
                <div className="absolute bottom-4 right-4 flex items-center bg-black/50 text-white px-3 py-1 rounded-full">
                  <Star className="mr-1" size={14} fill="yellow" stroke="yellow" />
                  <span className="text-sm font-medium">{pkg.rating}</span>
                </div>
              </div>

              <CardHeader className="pb-3">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-indigo-900">{pkg.name}</h3>
                </div>
                
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                  <div className="flex items-center">
                    <Clock className="mr-1" size={16} />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="mr-1" size={16} />
                    <span>{pkg.groupSize}</span>
                  </div>
                </div>

                <p className="text-gray-700 text-sm leading-relaxed">{pkg.description}</p>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Highlights */}
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Highlight Kegiatan:</h4>
                  <div className="space-y-1">
                    {pkg.highlights.slice(0, 3).map((highlight, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-600">
                        <Check className="mr-2 text-green-600" size={14} />
                        <span>{highlight}</span>
                      </div>
                    ))}
                    {pkg.highlights.length > 3 && (
                      <span className="text-xs text-gray-500">+{pkg.highlights.length - 3} kegiatan lainnya</span>
                    )}
                  </div>
                </div>

                {/* Price */}
                <div className="bg-indigo-50 rounded-lg p-4 mb-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-sm text-gray-600">Dewasa</div>
                      <div className="text-lg font-bold text-indigo-600">{pkg.price.adult}</div>
                    </div>
                    {pkg.price.child !== '-' && (
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Anak-anak</div>
                        <div className="text-lg font-bold text-indigo-600">{pkg.price.child}</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button className="flex-1 bg-indigo-600 hover:bg-indigo-700">
                    <Calendar className="mr-2" size={16} />
                    Booking Sekarang
                  </Button>
                  <Button variant="outline" className="border-indigo-200 text-indigo-600 hover:bg-indigo-50">
                    Detail
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Custom Package CTA */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold mb-4">Paket Khusus Sesuai Keinginan Anda</h3>
              <p className="text-xl mb-6 max-w-2xl mx-auto">
                Tidak menemukan paket yang sesuai? Kami siap membuat paket wisata custom 
                yang disesuaikan dengan kebutuhan dan budget Anda.
              </p>
              <div className="flex justify-center gap-4">
                <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
                  Konsultasi Gratis
                </Button>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                  WhatsApp Kami
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Booking Info */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-indigo-600 text-4xl mb-4">📞</div>
              <h4 className="font-semibold mb-2">Booking Mudah</h4>
              <p className="text-gray-600 text-sm">
                Booking via WhatsApp, telepon, atau datang langsung ke kantor kami
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-indigo-600 text-4xl mb-4">💳</div>
              <h4 className="font-semibold mb-2">Pembayaran Fleksibel</h4>
              <p className="text-gray-600 text-sm">
                DP 30%, sisanya bisa dibayar H-3 sebelum keberangkatan
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-indigo-600 text-4xl mb-4">🔒</div>
              <h4 className="font-semibold mb-2">Jaminan Keamanan</h4>
              <p className="text-gray-600 text-sm">
                Asuransi perjalanan dan guide berpengalaman untuk keamanan Anda
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}