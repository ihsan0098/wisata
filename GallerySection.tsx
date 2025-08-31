import { useState } from 'react';
import { Play, Download, Share2, Heart, Eye } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MediaItem {
  id: number;
  type: 'photo' | 'video';
  title: string;
  category: string;
  url: string;
  thumbnail?: string;
  description: string;
  photographer?: string;
  date: string;
  likes: number;
  views: number;
}

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const mediaItems: MediaItem[] = [
    {
      id: 1,
      type: 'photo',
      title: 'Keindahan Goa Kelambu',
      category: 'destinasi',
      url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop',
      description: 'Formasi stalaktit dan stalagmit yang menakjubkan di dalam Goa Kelambu',
      photographer: 'Tim Pokdarwis',
      date: '15 Agustus 2024',
      likes: 128,
      views: 2345
    },
    {
      id: 2,
      type: 'video',
      title: 'Pertunjukan Talempong Batuang',
      category: 'budaya',
      url: '#',
      thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
      description: 'Rekaman pertunjukan Talempong Batuang pada malam festival budaya',
      photographer: 'Videografer Desa',
      date: '10 Agustus 2024',
      likes: 89,
      views: 1567
    },
    {
      id: 3,
      type: 'photo',
      title: 'Camping Ground di Pagi Hari',
      category: 'destinasi',
      url: 'https://images.unsplash.com/photo-1571863533956-01c88e79957e?w=800&h=600&fit=crop',
      description: 'Suasana pagi yang sejuk di area camping ground dengan kabut tipis',
      photographer: 'Ahmad Ridwan',
      date: '5 Agustus 2024',
      likes: 156,
      views: 2891
    },
    {
      id: 4,
      type: 'photo',
      title: 'Proses Tenun Songket',
      category: 'umkm',
      url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
      description: 'Pengrajin lokal sedang menenun songket dengan teknik tradisional',
      photographer: 'Siti Aminah',
      date: '28 Juli 2024',
      likes: 203,
      views: 3456
    },
    {
      id: 5,
      type: 'video',
      title: 'Tour Virtual Desa Wisata',
      category: 'promosi',
      url: '#',
      thumbnail: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&h=600&fit=crop',
      description: 'Video tour virtual mengelilingi seluruh destinasi wisata di desa',
      photographer: 'Tim Media',
      date: '20 Juli 2024',
      likes: 312,
      views: 5678
    },
    {
      id: 6,
      type: 'photo',
      title: 'Sunset di Batu Runcing',
      category: 'destinasi',
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      description: 'Pemandangan sunset yang spektakuler dari puncak Batu Runcing',
      photographer: 'Yusuf Hakim',
      date: '15 Juli 2024',
      likes: 278,
      views: 4123
    },
    {
      id: 7,
      type: 'photo',
      title: 'Kolam Renang Mudiak Lugha',
      category: 'destinasi',
      url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
      description: 'Kesegaran air pegunungan di kolam renang alami',
      photographer: 'Ratna Dewi',
      date: '8 Juli 2024',
      likes: 167,
      views: 2789
    },
    {
      id: 8,
      type: 'video',
      title: 'Pertunjukan Randai',
      category: 'budaya',
      url: '#',
      thumbnail: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop',
      description: 'Penampilan memukau seni Randai oleh grup terbaik desa',
      photographer: 'Tim Dokumentasi',
      date: '1 Juli 2024',
      likes: 145,
      views: 2234
    },
    {
      id: 9,
      type: 'photo',
      title: 'Produk UMKM Lokal',
      category: 'umkm',
      url: 'https://images.unsplash.com/photo-1617114467488-d6455dbfc681?w=800&h=600&fit=crop',
      description: 'Koleksi produk kerajinan dan makanan khas dari UMKM desa',
      photographer: 'Fitri Handayani',
      date: '25 Juni 2024',
      likes: 189,
      views: 3012
    }
  ];

  const categories = [
    { id: 'all', name: 'Semua', count: mediaItems.length },
    { id: 'destinasi', name: 'Destinasi', count: mediaItems.filter(item => item.category === 'destinasi').length },
    { id: 'budaya', name: 'Budaya', count: mediaItems.filter(item => item.category === 'budaya').length },
    { id: 'umkm', name: 'UMKM', count: mediaItems.filter(item => item.category === 'umkm').length },
    { id: 'promosi', name: 'Promosi', count: mediaItems.filter(item => item.category === 'promosi').length }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? mediaItems 
    : mediaItems.filter(item => item.category === selectedCategory);

  return (
    <section id="galeri" className="py-20 bg-gradient-to-b from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Galeri Multimedia</h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Koleksi foto dan video terbaik yang menampilkan keindahan alam, budaya, dan kehidupan masyarakat Silungkang Oso
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">150+</div>
              <div className="text-gray-600">Foto</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-green-600 mb-2">25+</div>
              <div className="text-gray-600">Video</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-orange-600 mb-2">50K+</div>
              <div className="text-gray-600">Views</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-purple-600 mb-2">2K+</div>
              <div className="text-gray-600">Likes</div>
            </CardContent>
          </Card>
        </div>

        {/* Category Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-12">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:grid-cols-none lg:inline-flex">
            {categories.map((category) => (
              <TabsTrigger key={category.id} value={category.id} className="relative">
                {category.name}
                <Badge variant="secondary" className="ml-2 text-xs">
                  {category.count}
                </Badge>
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value={selectedCategory} className="mt-8">
            {/* Media Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <Card key={item.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                  <div className="relative">
                    <ImageWithFallback
                      src={item.type === 'video' ? item.thumbnail! : item.url}
                      alt={item.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex justify-between items-end">
                          <div className="flex gap-2">
                            <Button size="sm" className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30">
                              {item.type === 'video' ? <Play size={16} /> : <Download size={16} />}
                            </Button>
                            <Button size="sm" className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30">
                              <Share2 size={16} />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Type Badge */}
                    <div className="absolute top-3 left-3">
                      <Badge className={item.type === 'video' ? 'bg-red-600' : 'bg-blue-600'}>
                        {item.type === 'video' ? (
                          <>
                            <Play className="mr-1" size={12} />
                            Video
                          </>
                        ) : (
                          <>
                            <div className="w-3 h-3 bg-white rounded mr-1"></div>
                            Foto
                          </>
                        )}
                      </Badge>
                    </div>

                    {/* Stats */}
                    <div className="absolute top-3 right-3 flex gap-2">
                      <div className="bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs flex items-center">
                        <Heart className="mr-1" size={12} />
                        {item.likes}
                      </div>
                      <div className="bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs flex items-center">
                        <Eye className="mr-1" size={12} />
                        {item.views}
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm mb-3 leading-relaxed">{item.description}</p>
                    
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span>oleh {item.photographer}</span>
                      <span>{item.date}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Kontribusi Konten</h3>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            Punya foto atau video menarik dari kunjungan Anda? Bagikan dengan kami dan dapatkan kesempatan 
            ditampilkan di galeri resmi Desa Wisata Silungkang Oso
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Upload Foto/Video
            </Button>
            <Button variant="outline" size="lg">
              Lihat Semua Galeri
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}