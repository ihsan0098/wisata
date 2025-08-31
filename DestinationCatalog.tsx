import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { 
  MapPin, 
  Clock, 
  Car, 
  Restroom, 
  TreePine, 
  Camera, 
  Tent,
  ExternalLink,
  QrCode
} from 'lucide-react';

const destinations = [
  {
    id: 1,
    name: "Pemandian Lubuak Lugha",
    description: "Kolam renang alami dengan air jernih dan pemandangan pegunungan yang menakjubkan.",
    image: "https://images.unsplash.com/photo-1618155471414-f805febdddca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc3dpbW1pbmclMjBwb29sJTIwd2F0ZXJmYWxsfGVufDF8fHx8MTc1NjU1NjI2Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    distance: "2.5 km",
    duration: "15 menit",
    facilities: ["toilet", "parkir", "gazebo", "foto"],
    category: "Wisata Air"
  },
  {
    id: 2,
    name: "Camping Ground Guak Kumbuah",
    description: "Area camping dengan fasilitas lengkap di tengah hutan pinus yang sejuk dan asri.",
    image: "https://images.unsplash.com/photo-1663788916006-97bf06661baa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwZ3JvdW5kJTIwZm9yZXN0JTIwdGVudHN8ZW58MXx8fHwxNzU2NTU2MjY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    distance: "4.2 km",
    duration: "25 menit",
    facilities: ["toilet", "parkir", "camping", "foto"],
    category: "Wisata Alam"
  },
  {
    id: 3,
    name: "Goa Kelambu",
    description: "Goa dengan formasi stalaktit dan stalagmit yang memukau, cocok untuk petualangan.",
    image: "https://images.unsplash.com/photo-1662494195774-66b8815e3dd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXZlJTIwbGltZXN0b25lJTIwZm9ybWF0aW9ufGVufDF8fHx8MTc1NjU1NjI3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    distance: "3.8 km",
    duration: "20 menit",
    facilities: ["parkir", "foto"],
    category: "Wisata Petualangan"
  },
  {
    id: 4,
    name: "Ngarai Kuniang",
    description: "Ngarai dengan tebing-tebing tinggi dan pemandangan yang spektakuler untuk hiking.",
    image: "https://images.unsplash.com/photo-1754956043193-4e379ff217f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW55b24lMjBnb3JnZSUyMHJvY2t5JTIwbGFuZHNjYXBlfGVufDF8fHx8MTc1NjU1NjI3NHww&ixlib=rb-4.1.0&q=80&w=1080",
    distance: "6.1 km",
    duration: "35 menit",
    facilities: ["parkir", "gazebo", "foto"],
    category: "Wisata Alam"
  },
  {
    id: 5,
    name: "Batu Runciang",
    description: "Formasi batuan unik dengan pemandangan lembah yang indah, spot foto terbaik.",
    image: "https://images.unsplash.com/photo-1754956043193-4e379ff217f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW55b24lMjBnb3JnZSUyMHJvY2t5JTIwbGFuZHNjYXBlfGVufDF8fHx8MTc1NjU1NjI3NHww&ixlib=rb-4.1.0&q=80&w=1080",
    distance: "5.5 km",
    duration: "30 menit",
    facilities: ["parkir", "foto"],
    category: "Wisata Alam"
  },
  {
    id: 6,
    name: "Puncak Microwave Silungkang",
    description: "Titik tertinggi dengan panorama 360° kota Sawahlunto dan pegunungan sekitar.",
    image: "https://images.unsplash.com/photo-1689969462727-f871f141a05f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHN1bW1pdCUyMHZpZXdwb2ludCUyMHRvd2VyfGVufDF8fHx8MTc1NjU1NjI3N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    distance: "7.3 km",
    duration: "45 menit",
    facilities: ["parkir", "gazebo", "foto"],
    category: "Wisata Alam"
  }
];

const facilityIcons = {
  toilet: Restroom,
  parkir: Car,
  gazebo: TreePine,
  camping: Tent,
  foto: Camera
};

export function DestinationCatalog() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#2f7a4f] rounded-full mb-6">
            <MapPin className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#2f7a4f] mb-4">
            Katalog Destinasi
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Temukan keindahan alam dan petualangan seru di 6 destinasi unggulan Desa Wisata Silungkang Oso
          </p>
          {/* Decorative line */}
          <div className="mt-8 flex justify-center">
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#c0882b] to-transparent rounded-full"></div>
          </div>
        </div>

        {/* Destination Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <Card 
              key={destination.id} 
              className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 bg-white border-0 shadow-lg"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Category badge */}
                <Badge className="absolute top-4 left-4 bg-[#2f7a4f] text-white border-0">
                  {destination.category}
                </Badge>
                
                {/* QR Code */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-white/90 rounded-lg flex items-center justify-center">
                  <QrCode className="w-5 h-5 text-[#2f7a4f]" />
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-[#2f7a4f] mb-3 group-hover:text-[#c0882b] transition-colors">
                  {destination.name}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {destination.description}
                </p>

                {/* Distance and Duration */}
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{destination.distance}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{destination.duration}</span>
                  </div>
                </div>

                {/* Facilities */}
                <div className="mb-6">
                  <p className="text-sm text-gray-500 mb-2">Fasilitas:</p>
                  <div className="flex items-center gap-3">
                    {destination.facilities.map((facility) => {
                      const IconComponent = facilityIcons[facility as keyof typeof facilityIcons];
                      return (
                        <div
                          key={facility}
                          className="w-8 h-8 bg-[#2f7a4f]/10 rounded-full flex items-center justify-center group-hover:bg-[#c0882b]/20 transition-colors"
                          title={facility.charAt(0).toUpperCase() + facility.slice(1)}
                        >
                          <IconComponent className="w-4 h-4 text-[#2f7a4f] group-hover:text-[#c0882b] transition-colors" />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Action Button */}
                <Button 
                  className="w-full bg-[#c0882b] hover:bg-[#a07324] text-white transition-all duration-300 group-hover:shadow-lg"
                  size="sm"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Buka di Maps
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">
            Butuh bantuan merencanakan perjalanan Anda?
          </p>
          <Button 
            size="lg" 
            className="bg-[#2f7a4f] hover:bg-[#245a3a] text-white px-8 py-4 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            Hubungi Pemandu Wisata
          </Button>
        </div>
      </div>
    </section>
  );
}