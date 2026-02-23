import { SiteContent } from './types';

export const INITIAL_CONTENT: SiteContent = {
  hero: {
    title: "Mitra Produksi Garmen Terpercaya",
    subtitle: "Solusi konveksi profesional di Purwakarta dengan standar kualitas industri internasional.",
    imageUrl: "https://picsum.photos/1920/1080?grayscale&blur=2",
  },
  stats: [
    { id: 's1', value: '50000+', label: 'Pcs/Bulan Kapasitas' },
    { id: 's2', value: '25', label: 'Tahun Pengalaman' },
    { id: 's3', value: '1200+', label: 'Tenaga Ahli' },
    { id: 's4', value: '14', label: 'Negara Ekspor' },
  ],
  services: [
    {
      id: '1',
      title: 'Seragam Kerja',
      description: 'Pembuatan seragam PDH, PDL, dan corporate wear dengan bahan premium yang nyaman dan tahan lama.',
      iconName: 'Briefcase',
    },
    {
      id: '2',
      title: 'Kaos Partai & Event',
      description: 'Produksi massal untuk kebutuhan kampanye atau event besar dengan kecepatan tinggi dan harga kompetitif.',
      iconName: 'Factory',
    },
    {
      id: '3',
      title: 'Jaket & Outerwear',
      description: 'Jaket bomber, varsity, dan hoodie dengan detail bordir komputer presisi tinggi.',
      iconName: 'Shirt',
    },
    {
      id: '4',
      title: 'Wearpack Safety',
      description: 'Pakaian pelindung kerja standar K3 untuk kebutuhan tambang, pabrik, dan industri berat.',
      iconName: 'Factory',
    },
    {
      id: '5',
      title: 'Jas Almamater',
      description: 'Jas formal untuk universitas, sekolah, dan organisasi dengan bahan drill berkualitas dan lining full.',
      iconName: 'Briefcase',
    },
    {
      id: '6',
      title: 'Training Olahraga',
      description: 'Setelan training pack untuk instansi atau sekolah dengan pilihan bahan diadora, lotto, atau adidas.',
      iconName: 'Shirt',
    },
  ],
  portfolio: [
    {
      id: 'p1',
      title: 'PT Indofood Uniform',
      category: 'Corporate',
      imageUrl: 'https://picsum.photos/600/400?random=1',
    },
    {
      id: 'p2',
      title: 'Bank Mandiri Gathering',
      category: 'Event',
      imageUrl: 'https://picsum.photos/600/400?random=2',
    },
    {
      id: 'p3',
      title: 'Safety Wear PLN',
      category: 'Industrial',
      imageUrl: 'https://picsum.photos/600/400?random=3',
    },
    {
      id: 'p4',
      title: 'Local Election Campaign',
      category: 'Mass Production',
      imageUrl: 'https://picsum.photos/600/400?random=4',
    },
  ],
  features: [
    {
      iconName: 'CheckCircle2',
      title: "Quality Control",
      desc: "Strict 3-step quality assurance process for every garment piece."
    },
    {
      iconName: 'Clock',
      title: "On-Time Delivery",
      desc: "Optimized production lines ensuring your deadlines are always met."
    },
    {
      iconName: 'BadgeDollarSign',
      title: "Competitive Pricing",
      desc: "Direct factory pricing without compromising on material quality."
    }
  ],
  workflow: [
    {
      id: 1,
      title: "Konsultasi & Sampel",
      desc: "Diskusi desain teknis, pemilihan material, dan pembuatan sampel prototipe.",
      iconName: 'Palette'
    },
    {
      id: 2,
      title: "Perencanaan Produksi",
      desc: "Alokasi lini produksi, sourcing material bulk, dan penjadwalan timeline ketat.",
      iconName: 'ClipboardList'
    },
    {
      id: 3,
      title: "Produksi Massal",
      desc: "Eksekusi pemotongan, penjahitan, dan finishing dengan kontrol kualitas bertahap.",
      iconName: 'Factory'
    },
    {
      id: 4,
      title: "Quality Control",
      desc: "Pengecekan final sisa benang, ukuran, dan detail jahitan sesuai standar.",
      iconName: 'CheckCircle2'
    },
    {
      id: 5,
      title: "Pengiriman",
      desc: "Packing standar retail dan pengiriman aman ke lokasi tujuan Anda.",
      iconName: 'Truck'
    }
  ],
  reviews: [
    { id: 1, name: "Budi Santoso", role: "CEO, PT Maju Jaya", text: "Kualitas seragam sangat memuaskan, bahan adem dan jahitan rapi.", rating: 5 },
    { id: 2, name: "Siti Aminah", role: "HRD, Bank Mandiri", text: "Pelayanan cepat dan ramah. Pengiriman tepat waktu sesuai deadline.", rating: 5 },
    { id: 3, name: "Rudi Hermawan", role: "Event Organizer", text: "Harga sangat kompetitif untuk pemesanan jumlah besar. Recommended!", rating: 4 },
    { id: 4, name: "Dewi Lestari", role: "Komunitas Sepeda", text: "Jersey komunitas kami hasilnya keren banget. Desain sesuai request.", rating: 5 },
    { id: 5, name: "Ahmad Rizki", role: "PT Indofood", text: "Sangat profesional. QC-nya ketat jadi barang yang diterima minim reject.", rating: 5 },
    { id: 6, name: "Linda Kusuma", role: "Universitas Indonesia", text: "Almamater mahasiswa bahannya bagus, tidak panas. Sablon juga awet.", rating: 4 },
    { id: 7, name: "Eko Prasetyo", role: "Distro Owner", text: "Vendor terbaik di Purwakarta. Jahitan standar ekspor.", rating: 5 },
    { id: 8, name: "Maya Putri", role: "Panitia 17an", text: "Kaos panitia murah tapi gak murahan. Sablonnya terang.", rating: 5 },
  ],
  contact: {
    address: 'Jl. Industri No. 45, Purwakarta, Jawa Barat',
    phone: '+62 812 3456 7890',
    email: 'hello@nusantaragarment.id',
  },
};