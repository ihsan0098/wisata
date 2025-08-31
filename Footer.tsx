import { MapPin, Phone, Mail, Clock, Instagram, Youtube, Facebook } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Separator } from './ui/separator';

export function Footer() {
  const socialLinks = [
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://instagram.com/desawisatasilungkangoso',
      handle: '@desawisatasilungkangoso',
      color: 'hover:text-pink-500'
    },
    {
      name: 'TikTok',
      icon: () => <div className="w-5 h-5 bg-current rounded-sm"></div>,
      url: 'https://tiktok.com/@silungkangoso',
      handle: '@silungkangoso',
      color: 'hover:text-black'
    },
    {
      name: 'YouTube',
      icon: Youtube,
      url: 'https://youtube.com/c/SilungkangOsoTourism',
      handle: 'Silungkang Oso Tourism',
      color: 'hover:text-red-500'
    },
    {
      name: 'Facebook',
      icon: Facebook,
      url: 'https://facebook.com/desawisatasilungkangoso',
      handle: 'Desa Wisata Silungkang Oso',
      color: 'hover:text-blue-500'
    }
  ];

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Alamat',
      details: ['Desa Silungkang Oso', 'Kec. Silungkang, Kota Sawahlunto', 'Sumatera Barat 27411']
    },
    {
      icon: Phone,
      title: 'Telepon',
      details: ['+62 813-xxxx-xxxx', '+62 821-xxxx-xxxx (WhatsApp)']
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@silungkangoso.com', 'pokdarwis@silungkangoso.com']
    },
    {
      icon: Clock,
      title: 'Jam Operasional',
      details: ['Senin - Jumat: 08:00 - 17:00 WIB', 'Sabtu - Minggu: 07:00 - 18:00 WIB']
    }
  ];

  const quickLinks = [
    { name: 'Tentang Kami', href: '#profil' },
    { name: 'Destinasi Wisata', href: '#destinasi' },
    { name: 'Paket Wisata', href: '#' },
    { name: 'Booking Online', href: '#' },
    { name: 'Blog & Artikel', href: '#' },
    { name: 'FAQ', href: '#' }
  ];

  const tourismServices = [
    { name: 'Tour Guide', href: '#' },
    { name: 'Transportasi', href: '#' },
    { name: 'Homestay', href: '#' },
    { name: 'Paket Wisata', href: '#' },
    { name: 'Event Organizer', href: '#' },
    { name: 'Dokumentasi', href: '#' }
  ];

  return (
    <footer id="kontak" className="bg-gradient-to-b from-green-900 to-blue-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-red-900 font-bold text-lg">SO</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-yellow-400">Desa Wisata</h3>
                <p className="text-sm text-yellow-200">Silungkang Oso</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Destinasi wisata berkelanjutan yang memadukan keindahan alam, kekayaan budaya Minangkabau, 
              dan pemberdayaan ekonomi kreatif masyarakat lokal.
            </p>
            
            {/* Social Media */}
            <div>
              <h4 className="font-semibold text-yellow-400 mb-4">Ikuti Kami</h4>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      className={`bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-200 ${social.color} group`}
                      title={social.handle}
                    >
                      <IconComponent size={20} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-yellow-400 mb-6">Tautan Cepat</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-yellow-400 transition-colors duration-200 flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-yellow-400 transition-all duration-200 mr-0 group-hover:mr-2"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tourism Services */}
          <div>
            <h4 className="text-lg font-bold text-yellow-400 mb-6">Layanan Wisata</h4>
            <ul className="space-y-3">
              {tourismServices.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="text-gray-300 hover:text-yellow-400 transition-colors duration-200 flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-yellow-400 transition-all duration-200 mr-0 group-hover:mr-2"></span>
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-yellow-400 mb-6">Kontak & Lokasi</h4>
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="bg-yellow-500/20 p-2 rounded-lg flex-shrink-0">
                      <IconComponent size={16} className="text-yellow-400" />
                    </div>
                    <div>
                      <h5 className="font-medium text-yellow-200 mb-1">{info.title}</h5>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-300 text-sm">{detail}</p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Contact Form & Map Section */}
        <div className="mt-16 grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <h4 className="text-xl font-bold text-yellow-400 mb-6">Kirim Pesan</h4>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input 
                    placeholder="Nama Lengkap" 
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-300"
                  />
                  <Input 
                    type="email" 
                    placeholder="Email" 
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-300"
                  />
                </div>
                <Input 
                  placeholder="No. Telepon" 
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-300"
                />
                <Input 
                  placeholder="Subject" 
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-300"
                />
                <Textarea 
                  placeholder="Pesan Anda..." 
                  rows={4}
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-300"
                />
                <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black">
                  Kirim Pesan
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Map */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <h4 className="text-xl font-bold text-yellow-400 mb-6">Lokasi Kami</h4>
              <div className="bg-gray-300 rounded-lg h-64 flex items-center justify-center text-gray-600 mb-4">
                {/* Placeholder for Google Maps */}
                <div className="text-center">
                  <MapPin size={48} className="mx-auto mb-2" />
                  <p className="font-medium">Google Maps Integration</p>
                  <p className="text-sm">Desa Silungkang Oso, Sawahlunto</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Buka di Google Maps
                </Button>
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Petunjuk Arah
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Newsletter */}
        <div className="mt-16">
          <Card className="bg-gradient-to-r from-orange-600/80 to-red-600/80 backdrop-blur-sm border-white/20">
            <CardContent className="p-8 text-center">
              <h4 className="text-2xl font-bold text-white mb-4">Newsletter Desa Wisata</h4>
              <p className="text-white/90 mb-6 max-w-2xl mx-auto">
                Dapatkan update terbaru tentang destinasi wisata, acara budaya, dan promo menarik 
                langsung di inbox Anda
              </p>
              <div className="flex max-w-md mx-auto gap-3">
                <Input 
                  type="email" 
                  placeholder="Masukkan email Anda" 
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                />
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-black px-8">
                  Subscribe
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Separator className="bg-white/20" />

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-gray-300 text-sm">
            <p>&copy; 2025 Desa Wisata Silungkang Oso. All rights reserved.</p>
            <p className="mt-1">Program PPK Ormawa UKFF UNP 2025 | Digitalisasi Wisata & Pemberdayaan Ekonomi Kreatif</p>
          </div>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}