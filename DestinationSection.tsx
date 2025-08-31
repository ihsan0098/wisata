import { MapPin, Camera, Clock, Star, QrCode } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Destination {
  id: number;
  name: string;
  category: string;
  description: string;
  features: string[];
  image: string;
  gallery: string[];
  operationalHours: string;
  ticketPrice: string;
  rating: number;
  difficulty: 'Mudah' | 'Sedang' | 'Menantang';
}

export function DestinationSection() {
  const destinations: Destination[] = [
    {
      id: 1,
      name: 'Goa Kelambu',
      category: 'Wisata Alam',
      description: 'Goa alami yang menakjubkan dengan formasi stalaktit dan stalagmit yang terbentuk selama ribuan tahun. Pengalaman eksplorasi yang tak terlupakan menanti Anda di dalam goa yang eksotis ini.',
      features: ['Stalaktit & Stalagmit', 'Air Terjun Mini', 'Kolam Alami', 'Spot Foto Instagramable'],
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=400&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=200&fit=crop'
      ],
      operationalHours: '08:00 - 17:00 WIB',
      ticketPrice: 'Rp 15.000',
      rating: 4.7,
      difficulty: 'Sedang'
    },
    {
      id: 2,
      name: 'Camping Ground Guak Kumbuah Village',
      category: 'Wisata Petualangan',
      description: 'Area camping yang dilengkapi fasilitas lengkap di tengah alam pegunungan. Nikmati malam berbintang dengan udara segar dan pemandangan yang memukau.',
      features: ['Area Camping Luas', 'Fasilitas MCK', 'Spot Api Unggun', 'Gazebo & Shelter'],
      image: 'https://images.unsplash.com/photo-1571863533956-01c88e79957e?w=600&h=400&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1471115853179-bb1d604434e0?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1537565266759-d30eac2245bf?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=300&h=200&fit=crop'
      ],
      operationalHours: '24 Jam',
      ticketPrice: 'Rp 25.000/malam',
      rating: 4.5,
      difficulty: 'Mudah'
    },
    {
      id: 3,
      name: 'Kolam Renang Mudiak Lugha',
      category: 'Wisata Air',
      description: 'Kolam renang alami dengan air pegunungan yang jernih dan segar. Tempat yang sempurna untuk berenang dan bersantai bersama keluarga.',
      features: ['Air Pegunungan Jernih', 'Kolam Dewasa & Anak', 'Area Gazebo', 'Warung Makan'],
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1520637836862-4d197d17c35a?w=300&h=200&fit=crop'
      ],
      operationalHours: '07:00 - 18:00 WIB',
      ticketPrice: 'Rp 10.000',
      rating: 4.3,
      difficulty: 'Mudah'
    },
    {
      id: 4,
      name: 'Batu Runcing',
      category: 'Wisata Alam',
      description: 'Formasi batuan unik dengan pemandangan panorama yang spektakuler. Spot yang perfect untuk sunrise dan sunset dengan view 360 derajat.',
      features: ['Pemandangan 360°', 'Spot Sunrise/Sunset', 'Formasi Batuan Unik', 'Jalur Hiking'],
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=300&h=200&fit=crop'
      ],
      operationalHours: '05:00 - 19:00 WIB',
      ticketPrice: 'Rp 5.000',
      rating: 4.8,
      difficulty: 'Menantang'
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
    <section id="destinasi" className="py-20 bg-gradient-to-b from-blue-50 to-green-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-blue-900 mb-4">Destinasi Wisata Unggulan</h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Jelajahi keindahan alam dan petualangan seru di berbagai destinasi wisata pilihan
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {destinations.map((destination) => (
            <Card key={destination.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 hover-lift transform hover:scale-105 group">
              <div className="relative">
                <ImageWithFallback
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-white/90">
                    {destination.category}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge className={getDifficultyColor(destination.difficulty)}>
                    {destination.difficulty}
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4 flex items-center bg-black/50 text-white px-3 py-1 rounded-full">
                  <Star className="mr-1" size={16} fill="yellow" stroke="yellow" />
                  <span className="text-sm font-medium">{destination.rating}</span>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-blue-900 mb-3">{destination.name}</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">{destination.description}</p>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Fasilitas & Keunggulan:</h4>
                  <div className="flex flex-wrap gap-2">
                    {destination.features.map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Gallery Preview */}
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Galeri:</h4>
                  <div className="flex gap-2">
                    {destination.gallery.map((image, index) => (
                      <ImageWithFallback
                        key={index}
                        src={image}
                        alt={`${destination.name} gallery ${index + 1}`}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                </div>

                {/* Info */}
                <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                  <div className="flex items-center text-gray-600">
                    <Clock className="mr-2" size={16} />
                    <span>{destination.operationalHours}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="mr-2">💰</span>
                    <span>{destination.ticketPrice}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                    <MapPin className="mr-2" size={16} />
                    Lihat Lokasi
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Camera className="mr-2" size={16} />
                    Galeri Foto
                  </Button>
                  <Button variant="outline" size="sm">
                    <QrCode size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pojok Budaya Section */}
        <div className="mt-16">
          <Card className="bg-gradient-to-r from-orange-600 to-red-600 text-white overflow-hidden">
            <CardContent className="p-8">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-3xl font-bold mb-4">Pojok Budaya Silungkang</h3>
                  <p className="text-xl mb-6 leading-relaxed">
                    Pusat pelestarian dan promosi budaya Minangkabau dengan berbagai atraksi 
                    seni tradisional, workshop kerajinan, dan pertunjukan budaya authentik.
                  </p>
                  <div className="flex flex-wrap gap-3 mb-6">
                    <Badge className="bg-white/20 text-white">Workshop Songket</Badge>
                    <Badge className="bg-white/20 text-white">Pertunjukan Randai</Badge>
                    <Badge className="bg-white/20 text-white">Galeri Kerajinan</Badge>
                    <Badge className="bg-white/20 text-white">Museum Mini</Badge>
                  </div>
                  <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
                    Kunjungi Pojok Budaya
                  </Button>
                </div>
                <div>
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=350&fit=crop"
                    alt="Pojok Budaya Silungkang"
                    className="w-full h-64 object-cover rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}