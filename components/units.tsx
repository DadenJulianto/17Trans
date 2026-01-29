import { Users, Building2, CalendarCheck, Car } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Units() {
  const units = [
    {
      name: 'Berbagai Mobil',
      icon: '🚗',
      price: 'Sesuai Destinasi',
      capacity: '7 penumpang',
      features: ['AC standar', 'Kursi empuk', 'Stop rutin', 'Tiket asuransi'],
      image: '/mobil.png',
    },
    {
      name: 'Hiace Premio',
      icon: '🚎',
      price: 'Sesuai Destinasi',
      capacity: '14 penumpang',
      featured: true,
      features: [
        'AC premium',
        'Kursi recline',
        'Wifi gratis',
        'Snack & minuman',
        'Tiket asuransi',
      ],
      image: '/hp.png',
    },
    {
      name: 'Isuzu Elf Long',
      icon: '🚐',
      price: 'Sesuai Destinasi',
      capacity: '19 penumpang',
      features: [
        'AC eksklusif',
        'Kursi VIP',
        'Wifi premium',
        'Catering lengkap',
        'Asuransi + Roadworthiness',
      ],
      image: '/elf.png',
    },
    {
      name: 'Bus Pariwisata',
      icon: '🚌',
      price: 'Sesuai Destinasi',
      capacity: '60 penumpang',
      features: [
        'AC eksklusif',
        'Kursi VIP',
        'Wifi premium',
        'Catering lengkap',
        'Asuransi + Roadworthiness',
      ],
      image: '/bus.png',
    },
  ]

  return (
    <section
      id="units"
      className="
        py-20 md:py-32
        bg-gradient-to-br
        from-[#FFF6D5] via-[#FFE9A6] to-[#FFD65C]
      "
    >
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-4 rounded-full text-sm font-semibold bg-[#FFE08A] text-[#8A5A00]">
            Unit Kendaraan
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#8A5A00] mb-4">
            Pilihan Unit Perjalanan Kami
          </h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Unit lengkap untuk perjalanan wisata maupun kebutuhan bisnis.
          </p>
        </div>

        {/* GRID UNIT – 4 CARD SEJAJAR */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {units.map((unit, i) => (
            <div
              key={i}
              className={`rounded-2xl overflow-hidden bg-white shadow-lg transition hover:-translate-y-2 ${
                unit.featured ? 'ring-2 ring-[#FFD65C]' : ''
              }`}
            >
              {unit.featured && (
                <div className="bg-[#FFD65C] text-[#8A5A00] text-sm font-bold text-center py-2">
                  ⭐ PALING POPULER
                </div>
              )}

              <div className="h-44 overflow-hidden">
                <img
                  src={unit.image}
                  alt={unit.name}
                  className="w-full h-full object-cover hover:scale-110 transition"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{unit.icon}</span>
                  <div>
                    <h3 className="text-lg font-bold text-[#8A5A00]">
                      {unit.name}
                    </h3>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Users className="h-4 w-4" />
                      {unit.capacity}
                    </div>
                  </div>
                </div>

                <div className="mb-5 p-4 rounded-xl bg-[#FFF1C1] border border-[#FFD65C]">
                  <p className="text-xl font-bold text-[#8A5A00]">
                    {unit.price}
                  </p>
                  <p className="text-xs text-gray-600">per perjalanan</p>
                </div>

                <div className="space-y-2 mb-6">
                  {unit.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#FFD65C]" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={`https://wa.me/6285733441457?text=${encodeURIComponent(
                    `Halo admin, saya tertarik memesan unit ${unit.name}.`
                  )}`}
                  target="_blank"
                >
                  <Button className="w-full bg-[#FFD65C] text-[#8A5A00] hover:bg-[#FFC93C]">
                    Pesan Sekarang
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* INFO SEWA BULANAN – PERSEGI PANJANG DI BAWAH */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-[#FFD65C]">
          <div className="grid grid-cols-1 md:grid-cols-3">
            
            {/* IMAGE */}
            <div className="h-56 md:h-full">
              <img
                src="/innova.png"
                alt="Sewa Mobil Bulanan"
                className="w-full h-full object-cover"
              />
            </div>

            {/* CONTENT */}
            <div className="md:col-span-2 p-8">
              <h3 className="text-3xl font-extrabold text-[#8A5A00] mb-4">
                Sewa Mobil Bulanan
              </h3>

              <p className="text-gray-600 mb-6 max-w-xl">
                Solusi transportasi jangka panjang untuk perusahaan, UMKM,
                dan kebutuhan operasional proyek.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-[#FFD65C]" />
                  Untuk perusahaan & instansi
                </div>
                <div className="flex items-center gap-2">
                  <CalendarCheck className="h-4 w-4 text-[#FFD65C]" />
                  Kontrak fleksibel bulanan
                </div>
                <div className="flex items-center gap-2">
                  <Car className="h-4 w-4 text-[#FFD65C]" />
                  Dengan / tanpa driver
                </div>
                <div className="flex items-center gap-2">
                  <Car className="h-4 w-4 text-[#FFD65C]" />
                  Unit siap pakai & terawat
                </div>
              </div>

              <a
                href="https://wa.me/6285733441457?text=Halo admin, saya tertarik sewa mobil bulanan untuk perusahaan."
                target="_blank"
              >
                <Button className="px-8 py-3 bg-[#FFD65C] text-[#8A5A00] hover:bg-[#FFC93C]">
                  Tanya Admin
                </Button>
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
