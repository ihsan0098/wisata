import { Calendar, Music, Camera, MapPin, Clock, Users } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Event {
  id: number;
  title: string;
  type: 'pertunjukan' | 'pameran' | 'workshop' | 'festival';
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  isUpcoming: boolean;
  capacity?: number;
  ticketPrice?: string;
}

export function CultureEventSection() {
  const events: Event[] = [
    {
      id: 1,
      title: 'Pertunjukan Talempong Batuang',
      type: 'pertunjukan',
      date: '15 September 2024',
      time: '19:30 WIB',
      location: 'Pojok Budaya Silungkang',
      description: 'Menikmati harmoni musik tradisional Talempong Batuang yang dimainkan oleh grup terbaik desa dalam suasana malam yang magis.',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop',
      isUpcoming: true,
      capacity: 150,
      ticketPrice: 'Gratis'
    },
    {
      id: 2,
      title: 'Festival Randai Silungkang',
      type: 'festival',
      date: '22-24 September 2024',
      time: '14:00 - 21:00 WIB',
      location: 'Lapangan Desa',
      description: 'Festival tahunan yang menampilkan berbagai grup Randai dari seluruh Sumatera Barat dalam kompetisi dan pertunjukan spektakuler.',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=400&fit=crop',
      isUpcoming: true,
      capacity: 500,
      ticketPrice: 'Rp 25.000'
    },
    {
      id: 3,
      title: 'Pameran UMKM & Kerajinan Lokal',
      type: 'pameran',
      date: '1-7 Oktober 2024',
      time: '09:00 - 17:00 WIB',
      location: 'Balai Desa Silungkang',
      description: 'Pameran produk-produk unggulan UMKM lokal termasuk songket, kerajinan kayu, dan kuliner khas dengan berbagai promo menarik.',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=400&fit=crop',
      isUpcoming: true,
      ticketPrice: 'Gratis'
    },
    {
      id: 4,
      title: 'Workshop Tenun Songket',
      type: 'workshop',
      date: '5 Oktober 2024',
      time: '10:00 - 16:00 WIB',
      location: 'Sanggar Tenun Ibu Sari',
      description: 'Belajar teknik dasar menenun songket dari pengrajin berpengalaman. Peserta akan membuat miniatur songket sebagai kenang-kenangan.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
      isUpcoming: true,
      capacity: 20,
      ticketPrice: 'Rp 150.000'
    },
    {
      id: 5,
      title: 'Wisata Edukasi Budaya',
      type: 'workshop',
      date: 'Setiap Sabtu',
      time: '08:00 - 15:00 WIB',
      location: 'Tour Desa Wisata',
      description: 'Program edukasi budaya yang mengajak peserta mengenal sejarah, tradisi, dan kearifan lokal masyarakat Silungkang Oso.',
      image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600&h=400&fit=crop',
      isUpcoming: true,
      capacity: 30,
      ticketPrice: 'Rp 75.000'
    },
    {
      id: 6,
      title: 'Lomba Fotografi Wisata Desa',
      type: 'festival',
      date: '15-30 Oktober 2024',
      time: 'Sepanjang hari',
      location: 'Seluruh area desa wisata',
      description: 'Kompetisi fotografi dengan tema "Keindahan & Budaya Silungkang Oso" dengan total hadiah jutaan rupiah.',
      image: 'https://images.unsplash.com/photo-1471115853179-bb1d604434e0?w=600&h=400&fit=crop',
      isUpcoming: true,
      ticketPrice: 'Rp 50.000'
    }
  ];

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'pertunjukan': return 'bg-purple-100 text-purple-800';
      case 'pameran': return 'bg-blue-100 text-blue-800';
      case 'workshop': return 'bg-green-100 text-green-800';
      case 'festival': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'pertunjukan': return <Music size={16} />;
      case 'pameran': return <Camera size={16} />;
      case 'workshop': return <Users size={16} />;
      case 'festival': return <Calendar size={16} />;
      default: return <Calendar size={16} />;
    }
  };

  return (
    <section id="budaya" className="py-20 bg-gradient-to-b from-purple-50 to-pink-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-purple-900 mb-4">Budaya & Event</h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Ikuti berbagai acara budaya dan kegiatan menarik yang diadakan di Desa Wisata Silungkang Oso
          </p>
        </div>

        {/* Cultural Heritage Banner */}
        <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-xl text-white p-8 mb-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">Warisan Budaya Minangkabau</h3>
              <p className="text-xl mb-6 leading-relaxed">
                Silungkang Oso adalah rumah bagi seni tradisional Talempong Batuang dan Randai yang telah 
                dilestarikan secara turun-temurun. Setiap pertunjukan membawa Anda dalam perjalanan spiritual 
                dan budaya yang mendalam.
              </p>
              <div className="flex flex-wrap gap-3">
                <Badge className="bg-white/20 text-white">Talempong Batuang</Badge>
                <Badge className="bg-white/20 text-white">Seni Randai</Badge>
                <Badge className="bg-white/20 text-white">Tari Tradisional</Badge>
                <Badge className="bg-white/20 text-white">Cerita Rakyat</Badge>
              </div>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=350&fit=crop"
                alt="Budaya Minangkabau"
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <Card key={event.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <ImageWithFallback
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge className={getEventTypeColor(event.type)}>
                    <span className="mr-1">{getEventTypeIcon(event.type)}</span>
                    {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                  </Badge>
                </div>
                {event.isUpcoming && (
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-green-600 text-white">
                      Upcoming
                    </Badge>
                  </div>
                )}
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{event.description}</p>

                {/* Event Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="mr-2" size={16} />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="mr-2" size={16} />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="mr-2" size={16} />
                    <span>{event.location}</span>
                  </div>
                  {event.capacity && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="mr-2" size={16} />
                      <span>Kapasitas: {event.capacity} orang</span>
                    </div>
                  )}
                </div>

                {/* Price and Action */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-bold text-purple-600">
                    {event.ticketPrice || 'Gratis'}
                  </span>
                </div>

                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  {event.ticketPrice === 'Gratis' ? 'Daftar Sekarang' : 'Beli Tiket'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <h3 className="text-2xl font-bold text-purple-900 mb-4">Ingin Tahu Lebih Banyak?</h3>
          <p className="text-gray-700 mb-6">
            Ikuti media sosial kami untuk mendapatkan update terbaru tentang acara budaya dan kegiatan menarik lainnya
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
              Follow Instagram
            </Button>
            <Button variant="outline" size="lg">
              Subscribe Newsletter
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}