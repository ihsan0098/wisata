import { ShoppingBag, Store, Truck, Star, ExternalLink } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
  seller: string;
  rating: number;
  inStock: boolean;
  isHandmade: boolean;
}

export function CreativeEconomySection() {
  const products: Product[] = [
    {
      id: 1,
      name: 'Songket Silungkang Premium',
      category: 'Tekstil Tradisional',
      description: 'Kain songket berkualitas tinggi dengan motif khas Silungkang, dibuat dengan teknik tenun tradisional menggunakan benang emas dan perak.',
      price: 'Rp 1.500.000 - 3.500.000',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
      seller: 'Kelompok Tenun Ibu Sari',
      rating: 4.9,
      inStock: true,
      isHandmade: true
    },
    {
      id: 2,
      name: 'Perca Songket Accessories',
      category: 'Aksesoris',
      description: 'Berbagai aksesoris cantik dari perca kain songket seperti tas, dompet, dan hiasan rumah dengan sentuhan modern.',
      price: 'Rp 75.000 - 250.000',
      image: 'https://images.unsplash.com/photo-1617114467488-d6455dbfc681?w=400&h=300&fit=crop',
      seller: 'UMKM Kreatif Silungkang',
      rating: 4.7,
      inStock: true,
      isHandmade: true
    },
    {
      id: 3,
      name: 'Kayu Manis Kualitas Export',
      category: 'Produk Pertanian',
      description: 'Kayu manis asli Silungkang dengan aroma dan kualitas terbaik, cocok untuk bumbu masakan dan minuman herbal.',
      price: 'Rp 85.000 - 150.000/kg',
      image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=400&h=300&fit=crop',
      seller: 'Koperasi Tani Silungkang',
      rating: 4.8,
      inStock: true,
      isHandmade: false
    },
    {
      id: 4,
      name: 'Kerajinan Kayu Ukir',
      category: 'Kerajinan Tangan',
      description: 'Berbagai kerajinan ukiran kayu dengan motif Minangkabau, mulai dari miniatur rumah gadang hingga hiasan dinding.',
      price: 'Rp 125.000 - 750.000',
      image: 'https://images.unsplash.com/photo-1588392382834-a891154bca4d?w=400&h=300&fit=crop',
      seller: 'Sanggar Ukir Tradisional',
      rating: 4.6,
      inStock: true,
      isHandmade: true
    },
    {
      id: 5,
      name: 'Dodol Durian Silungkang',
      category: 'Makanan Olahan',
      description: 'Dodol durian premium dengan rasa autentik Minangkabau, dibuat dari durian pilihan dan gula aren asli.',
      price: 'Rp 45.000 - 85.000',
      image: 'https://images.unsplash.com/photo-1571197119282-7c4bbc7d4838?w=400&h=300&fit=crop',
      seller: 'Home Industry Pak Budi',
      rating: 4.5,
      inStock: true,
      isHandmade: true
    },
    {
      id: 6,
      name: 'Keripik Sanjai Balado',
      category: 'Makanan Ringan',
      description: 'Keripik sanjai dengan bumbu balado khas Padang, renyah dan pedas dengan cita rasa yang nagih.',
      price: 'Rp 25.000 - 50.000',
      image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&h=300&fit=crop',
      seller: 'Dapur Tradisional Ibu Ani',
      rating: 4.4,
      inStock: true,
      isHandmade: true
    }
  ];

  const marketplaceLinks = [
    { name: 'Shopee', url: '#', icon: '🛒' },
    { name: 'Tokopedia', url: '#', icon: '🏪' },
    { name: 'Bukalapak', url: '#', icon: '🛍️' },
    { name: 'Instagram Shop', url: '#', icon: '📱' }
  ];

  return (
    <section id="ekonomi" className="py-20 bg-gradient-to-b from-orange-50 to-yellow-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-orange-900 mb-4">Ekonomi Kreatif Desa</h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Dukung ekonomi lokal dengan membeli produk-produk berkualitas dari UMKM Silungkang Oso
          </p>
        </div>

        {/* Marketplace Links */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-12">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-6">Belanja Online di Marketplace</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {marketplaceLinks.map((marketplace) => (
              <Button
                key={marketplace.name}
                variant="outline"
                className="h-16 flex flex-col items-center justify-center space-y-1 border-orange-200 hover:bg-orange-50"
              >
                <span className="text-2xl">{marketplace.icon}</span>
                <span className="text-sm font-medium">{marketplace.name}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="secondary" className="bg-white/90">
                    {product.category}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  {product.isHandmade && (
                    <Badge className="bg-green-600 text-white text-xs">
                      Handmade
                    </Badge>
                  )}
                  {product.inStock ? (
                    <Badge className="bg-blue-600 text-white text-xs">
                      Stok Tersedia
                    </Badge>
                  ) : (
                    <Badge variant="destructive" className="text-xs">
                      Habis
                    </Badge>
                  )}
                </div>
                <div className="absolute bottom-3 left-3 flex items-center bg-black/50 text-white px-2 py-1 rounded-full">
                  <Star className="mr-1" size={14} fill="yellow" stroke="yellow" />
                  <span className="text-sm font-medium">{product.rating}</span>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-3 text-sm leading-relaxed">{product.description}</p>
                
                <div className="mb-4">
                  <p className="text-lg font-bold text-orange-600 mb-1">{product.price}</p>
                  <p className="text-sm text-gray-500">oleh {product.seller}</p>
                </div>

                <div className="flex gap-2">
                  <Button 
                    className="flex-1 bg-orange-600 hover:bg-orange-700"
                    disabled={!product.inStock}
                  >
                    <ShoppingBag className="mr-2" size={16} />
                    {product.inStock ? 'Beli Sekarang' : 'Stok Habis'}
                  </Button>
                  <Button variant="outline" size="sm">
                    <ExternalLink size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* UMKM Support Section */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-br from-green-600 to-blue-600 text-white">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Store className="mr-3" size={32} />
                <h3 className="text-2xl font-bold">Daftar UMKM</h3>
              </div>
              <p className="text-lg mb-6 leading-relaxed">
                Bergabunglah dengan komunitas UMKM Silungkang Oso dan dapatkan akses ke pelatihan, 
                pemasaran online, dan jejaring bisnis yang lebih luas.
              </p>
              <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100">
                Daftar Sekarang
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-600 to-pink-600 text-white">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <Truck className="mr-3" size={32} />
                <h3 className="text-2xl font-bold">Layanan Pengiriman</h3>
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-green-400 rounded-full mr-3"></span>
                  <span>Pengiriman ke seluruh Indonesia</span>
                </div>
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-green-400 rounded-full mr-3"></span>
                  <span>COD tersedia untuk area Sumbar</span>
                </div>
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-green-400 rounded-full mr-3"></span>
                  <span>Kemasan aman dan eco-friendly</span>
                </div>
              </div>
              <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
                Info Lengkap
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}