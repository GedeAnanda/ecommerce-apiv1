import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const categories = [
  { name: 'Elektronik' },
  { name: 'Fashion Pria' },
  { name: 'Fashion Wanita' },
  { name: 'Makanan & Minuman' },
  { name: 'Kesehatan & Kecantikan' },
  { name: 'Rumah & Dapur' },
  { name: 'Olahraga' },
  { name: 'Buku & Alat Tulis' },
  { name: 'Mainan & Hobi' },
  { name: 'Otomotif' },
]

const productsByCat = {
  'Elektronik': [
    { name: 'iPhone 15 Pro Max 256GB Natural Titanium', description: 'Smartphone flagship Apple terbaru dengan chip A17 Pro, kamera 48MP, dan layar Super Retina XDR 6.7 inci. Garansi resmi 1 tahun.', price: 19999000, stock: 25, image: 'https://picsum.photos/seed/iphone15pro/400/400' },
    { name: 'Samsung Galaxy S24 Ultra 512GB Titanium Black', description: 'Smartphone Android premium dengan S Pen built-in, kamera 200MP, layar Dynamic AMOLED 6.8 inci 120Hz, dan baterai 5000mAh.', price: 17499000, stock: 30, image: 'https://picsum.photos/seed/samsungs24/400/400' },
    { name: 'MacBook Air M3 13 inch 8GB 256GB Midnight', description: 'Laptop ultra tipis dengan chip Apple M3, baterai tahan 18 jam, layar Liquid Retina, dan desain tanpa kipas. Garansi resmi Apple.', price: 18999000, stock: 15, image: 'https://picsum.photos/seed/macbookair/400/400' },
    { name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphone', description: 'Headphone over-ear premium dengan noise cancelling terbaik di kelasnya, audio Hi-Res, baterai 30 jam, dan nyaman dipakai seharian.', price: 4499000, stock: 40, image: 'https://picsum.photos/seed/sonyheadphone/400/400' },
    { name: 'iPad Pro 11 inch M4 WiFi 256GB Space Black', description: 'Tablet profesional terbaru Apple dengan chip M4, layar Ultra Retina XDR dengan ProMotion 120Hz, dan kompatibel Apple Pencil Pro.', price: 14999000, stock: 20, image: 'https://picsum.photos/seed/ipadpro/400/400' },
    { name: 'ASUS ROG Zephyrus G14 Ryzen 9 RTX 4060 16GB', description: 'Laptop gaming premium ringkas dengan AMD Ryzen 9, GPU RTX 4060, layar 2K 165Hz, dan desain tangguh siap gaming kapanpun.', price: 22999000, stock: 12, image: 'https://picsum.photos/seed/roggaming/400/400' },
    { name: 'Xiaomi 14T Pro 5G 12GB 256GB Titan Black', description: 'Flagship Xiaomi dengan Leica camera, Snapdragon 8s Gen 3, layar AMOLED 144Hz, dan fast charging 90W.', price: 8999000, stock: 50, image: 'https://picsum.photos/seed/xiaomi14t/400/400' },
    { name: 'Canon EOS R50 Mirrorless Camera Kit 18-45mm', description: 'Kamera mirrorless entry-level Canon dengan sensor 24.2MP APS-C, video 4K, autofocus cepat, dan konektivitas WiFi/Bluetooth.', price: 11499000, stock: 18, image: 'https://picsum.photos/seed/canonr50/400/400' },
  ],
  'Fashion Pria': [
    { name: 'Kemeja Flanel Kotak-Kotak Premium Slim Fit', description: 'Kemeja flanel pria dengan bahan premium, motif kotak-kotak klasik, potongan slim fit yang nyaman. Tersedia berbagai warna pilihan.', price: 189000, stock: 100, image: 'https://picsum.photos/seed/kemejapria/400/400' },
    { name: 'Celana Chino Slim Fit Stretch Cotton', description: 'Celana chino pria berbahan stretch cotton berkualitas tinggi, potongan slim fit modern, nyaman dipakai seharian untuk kerja maupun santai.', price: 249000, stock: 80, image: 'https://picsum.photos/seed/celanapria/400/400' },
    { name: 'Nike Air Max 270 React ENG Running Shoes', description: 'Sepatu lari Nike dengan teknologi Air Max 270 dan React foam, memberikan kenyamanan maksimal dan tampilan sporty stylish.', price: 1299000, stock: 45, image: 'https://picsum.photos/seed/nikeairmax/400/400' },
    { name: 'Hoodie Fleece Premium Unisex Polos', description: 'Hoodie pria berbahan fleece premium tebal dan lembut, dengan tali hoodie dan kantong depan. Cocok untuk cuaca dingin.', price: 299000, stock: 120, image: 'https://picsum.photos/seed/hoodiepria/400/400' },
    { name: 'Kaos Polos Cotton Combed 30s Pria', description: 'Kaos pria berbahan cotton combed 30s berkualitas, lembut di kulit, tidak mudah melar, dan tersedia dalam 20+ pilihan warna.', price: 89000, stock: 200, image: 'https://picsum.photos/seed/kaospria/400/400' },
    { name: 'Jaket Bomber Varsity Pria Kekinian', description: 'Jaket bomber pria dengan desain varsity kekinian, bahan polyester berkualitas, nyaman dipakai dan cocok untuk berbagai aktivitas.', price: 349000, stock: 60, image: 'https://picsum.photos/seed/jaketbomber/400/400' },
  ],
  'Fashion Wanita': [
    { name: 'Dress Midi Floral Casual Wanita Kekinian', description: 'Dress midi wanita dengan motif floral cantik, bahan rayon lembut, potongan A-line yang flattering untuk berbagai bentuk tubuh.', price: 189000, stock: 90, image: 'https://picsum.photos/seed/dresswanita/400/400' },
    { name: 'Blouse Kerja Wanita Formal Lengan Panjang', description: 'Blouse kerja wanita berbahan premium, potongan formal elegan, nyaman dipakai seharian di kantor dengan berbagai pilihan warna.', price: 159000, stock: 110, image: 'https://picsum.photos/seed/blousewanita/400/400' },
    { name: 'Sepatu Heels Block Heel Formal Wanita 5cm', description: 'Sepatu heels wanita dengan block heel 5cm yang nyaman, bahan kulit sintetis premium, cocok untuk acara formal maupun kasual.', price: 399000, stock: 55, image: 'https://picsum.photos/seed/heelswanita/400/400' },
    { name: 'Tas Selempang Kulit Wanita Elegan Premium', description: 'Tas selempang wanita berbahan PU leather premium, desain minimalis elegan, dengan banyak kompartemen dan tali adjustable.', price: 349000, stock: 70, image: 'https://picsum.photos/seed/taswanita/400/400' },
    { name: 'Cardigan Rajut Oversize Wanita Korean Style', description: 'Cardigan rajut wanita dengan desain oversize ala Korean style, bahan rajutan halus dan hangat, cocok dipadukan berbagai outfit.', price: 219000, stock: 85, image: 'https://picsum.photos/seed/cardiganwanita/400/400' },
    { name: 'Rok Plisket Wanita Mini Trendy', description: 'Rok plisket wanita mini dengan bahan berkualitas, model trendy kekinian yang cocok dipadukan atasan apapun untuk tampilan stylish.', price: 149000, stock: 95, image: 'https://picsum.photos/seed/rokplisket/400/400' },
  ],
  'Makanan & Minuman': [
    { name: 'Kurma Medjool Premium Jordan 1kg Manis Lembut', description: 'Kurma Medjool asli dari Jordan, ukuran jumbo, tekstur lembut dan manis alami, kaya nutrisi. Dikemas higienis dalam box premium.', price: 189000, stock: 150, image: 'https://picsum.photos/seed/kurmamadjool/400/400' },
    { name: 'Kopi Arabika Gayo Aceh Single Origin 500gr', description: 'Kopi arabika single origin dari Gayo, Aceh. Flavor notes: coklat, karamel, buah-buahan tropis. Roast level medium. Freshly roasted.', price: 129000, stock: 200, image: 'https://picsum.photos/seed/kopiarabika/400/400' },
    { name: 'Madu Hutan Asli Kalimantan Raw Honey 1kg', description: 'Madu hutan murni dari Kalimantan, 100% alami tanpa tambahan gula, kaya enzim dan antioksidan. Dipanen langsung dari sarang lebah liar.', price: 159000, stock: 120, image: 'https://picsum.photos/seed/maduhutan/400/400' },
    { name: 'Coklat Monggo Dark Chocolate 77% Kakao 80gr', description: 'Dark chocolate premium buatan Yogyakarta dengan 77% kakao pilihan, rasa intens dan authentic. Cocok sebagai oleh-oleh premium.', price: 69000, stock: 300, image: 'https://picsum.photos/seed/coklatmonggo/400/400' },
    { name: 'Snack Box Keripik Pedas Premium 20 Pcs Mix', description: 'Paket snack box berisi 20 pcs keripik berbagai rasa pedas premium, cocok untuk ngemil atau oleh-oleh. Kemasan higienis sealed.', price: 99000, stock: 180, image: 'https://picsum.photos/seed/snackbox/400/400' },
    { name: 'Teh Herbal Organik Jahe Merah + Temulawak 30 Sachet', description: 'Teh herbal organik campuran jahe merah dan temulawak, bebas pestisida, cocok untuk menjaga imun dan menghangatkan tubuh.', price: 55000, stock: 250, image: 'https://picsum.photos/seed/tehherbal/400/400' },
  ],
  'Kesehatan & Kecantikan': [
    { name: 'Wardah UV Shield Essential Sunscreen SPF 50 PA+++', description: 'Sunscreen halal dengan SPF 50 PA+++, tekstur ringan, tidak lengket, cocok untuk kulit berminyak dan normal. BPOM terdaftar.', price: 89000, stock: 300, image: 'https://picsum.photos/seed/sunscreenwarda/400/400' },
    { name: 'Vitamin C 1000mg Effervescent 30 Tablet', description: 'Suplemen vitamin C dosis tinggi 1000mg dalam bentuk effervescent yang menyegarkan. Meningkatkan imunitas dan mencerahkan kulit.', price: 129000, stock: 200, image: 'https://picsum.photos/seed/vitaminc/400/400' },
    { name: 'Some By Mi AHA BHA PHA 30 Days Miracle Serum', description: 'Serum Korea terkenal untuk mengatasi jerawat dan bekas luka. Mengandung AHA, BHA, PHA yang efektif mencerahkan kulit.', price: 189000, stock: 150, image: 'https://picsum.photos/seed/serumkorea/400/400' },
    { name: 'Masker Sheet Korea Hydrating 10 Pcs Pack', description: 'Set masker sheet Korea dengan kandungan hyaluronic acid, collagen, dan vitamin C. Melembapkan dan mencerahkan kulit dalam 20 menit.', price: 79000, stock: 400, image: 'https://picsum.photos/seed/maskersheet/400/400' },
    { name: 'Parfum Original Eropa Calvin Klein Eternity 100ml', description: 'Parfum original Calvin Klein Eternity for Men/Women 100ml. Aroma floral-oriental tahan lama 8-12 jam. Garansi 100% original.', price: 599000, stock: 35, image: 'https://picsum.photos/seed/parfumck/400/400' },
    { name: 'Ms Glow Facial Wash Brightening 100ml', description: 'Sabun cuci muka Ms Glow dengan formula brightening yang membersihkan secara mendalam, melembapkan, dan mencerahkan kulit wajah.', price: 65000, stock: 350, image: 'https://picsum.photos/seed/msglow/400/400' },
  ],
  'Rumah & Dapur': [
    { name: 'Rice Cooker Digital Miyako 1.8L Stainless Inner', description: 'Rice cooker digital dengan inner pot stainless anti lengket, 8 fungsi memasak, timer, dan mode keep warm otomatis. Hemat listrik.', price: 499000, stock: 60, image: 'https://picsum.photos/seed/ricecookermiyako/400/400' },
    { name: 'Set Wajan Teflon Anti Lengket 3 Pcs Premium', description: 'Set 3 wajan teflon anti lengket dengan lapisan granite coating premium. Ukuran 20cm, 24cm, 28cm. Cocok untuk semua jenis kompor.', price: 299000, stock: 80, image: 'https://picsum.photos/seed/wajanteflon/400/400' },
    { name: 'Lampu LED Smart WiFi RGB 12W Tuya App Control', description: 'Lampu LED pintar WiFi dengan 16 juta warna RGB, kontrol via aplikasi Tuya/Smart Life, kompatibel Alexa dan Google Home.', price: 149000, stock: 200, image: 'https://picsum.photos/seed/lamputuya/400/400' },
    { name: 'Kursi Kantor Ergonomis Mesh Lumbar Support', description: 'Kursi kantor ergonomis dengan sandaran mesh breathable, lumbar support adjustable, dan armrest 4D. Cocok untuk WFH seharian.', price: 1299000, stock: 25, image: 'https://picsum.photos/seed/kursiergonomis/400/400' },
    { name: 'Rak Buku Kayu Minimalis 5 Tingkat Natural', description: 'Rak buku 5 tingkat dari material kayu MDF berkualitas dengan finishing natural minimalis. Mudah dirakit dan kuat menopang banyak buku.', price: 399000, stock: 45, image: 'https://picsum.photos/seed/rakbuku/400/400' },
    { name: 'Blender Portable Mini USB Rechargeable 380ml', description: 'Blender portable USB rechargeable kapasitas 380ml, mudah dibawa kemana-mana, pisau 6 sisi stainless steel, daya 45W.', price: 129000, stock: 150, image: 'https://picsum.photos/seed/blenderportable/400/400' },
  ],
  'Olahraga': [
    { name: 'Adidas Ultraboost 22 Running Shoes Pria Wanita', description: 'Sepatu lari Adidas dengan teknologi Boost cushioning terbaik, upper Primeknit yang fleksibel, dan outsole Continental rubber.', price: 899000, stock: 40, image: 'https://picsum.photos/seed/adidasultraboost/400/400' },
    { name: 'Matras Yoga Premium TPE Non-Slip 6mm Tebal', description: 'Matras yoga premium dari material TPE eco-friendly, tebal 6mm, permukaan non-slip ganda, ringan dan mudah dilipat.', price: 249000, stock: 75, image: 'https://picsum.photos/seed/matrasnyoga/400/400' },
    { name: 'Dumbbell Set Hexagonal Chrome 5kg + 10kg 4 Pcs', description: 'Set dumbbell hexagonal dengan coating chrome anti karat, grip nyaman, dan desain hexagonal yang mencegah menggelinding.', price: 349000, stock: 50, image: 'https://picsum.photos/seed/dumbbell/400/400' },
    { name: 'Jersey Futsal Grade Ori Bahan Dry-Fit Polyester', description: 'Jersey futsal grade original dengan bahan dry-fit polyester yang menyerap keringat. Bisa custom nama dan nomor punggung.', price: 199000, stock: 100, image: 'https://picsum.photos/seed/jerseyfutsal/400/400' },
    { name: 'Raket Badminton Yonex Astrox 88S Pro 3U', description: 'Raket badminton Yonex seri Astrox 88S Pro untuk pemain attack, teknologi nanotube, frame aero box untuk swing cepat.', price: 699000, stock: 30, image: 'https://picsum.photos/seed/raketbadminton/400/400' },
    { name: 'Sepeda Lipat Polygon Urbano 3.0 16 Speed', description: 'Sepeda lipat Polygon Urbano dengan 16 kecepatan, frame aluminium ringan, rem cakram, dan desain modern untuk urban commuting.', price: 3499000, stock: 15, image: 'https://picsum.photos/seed/sepedalipat/400/400' },
  ],
  'Buku & Alat Tulis': [
    { name: 'Atomic Habits - James Clear (Terjemahan Indonesia)', description: 'Buku bestseller internasional tentang cara membangun kebiasaan baik dan menghilangkan kebiasaan buruk secara efektif dan ilmiah.', price: 89000, stock: 200, image: 'https://picsum.photos/seed/atomichabits/400/400' },
    { name: 'Rich Dad Poor Dad - Robert T. Kiyosaki Edisi Baru', description: 'Buku finansial paling berpengaruh sepanjang masa tentang perbedaan mindset orang kaya dan miskin dalam mengelola uang.', price: 79000, stock: 180, image: 'https://picsum.photos/seed/richdad/400/400' },
    { name: 'The Psychology of Money - Morgan Housel', description: 'Buku tentang psikologi pengambilan keputusan finansial, bagaimana emosi mempengaruhi keputusan investasi dan cara berpikir tentang uang.', price: 95000, stock: 150, image: 'https://picsum.photos/seed/psychmoney/400/400' },
    { name: 'Laskar Pelangi - Andrea Hirata Novel', description: 'Novel bestseller Indonesia karya Andrea Hirata, mengisahkan perjuangan 10 anak miskin di Belitung yang bermimpi meraih pendidikan.', price: 65000, stock: 300, image: 'https://picsum.photos/seed/laskarpelangi/400/400' },
    { name: 'Notebook A5 Hardcover Premium Dotted 160 Halaman', description: 'Notebook A5 hardcover premium dengan kertas dotted 80gsm berkualitas, binding spiral, cocok untuk bullet journal dan sketching.', price: 45000, stock: 500, image: 'https://picsum.photos/seed/notebook/400/400' },
    { name: 'Pulpen Pilot G2 Gel Premium 0.7mm 12 Pcs', description: 'Set 12 pulpen gel Pilot G2 premium dengan ujung 0.7mm, tinta gel smooth, dan grip rubber yang nyaman. Bestseller pulpen gel.', price: 85000, stock: 400, image: 'https://picsum.photos/seed/pulpenpilot/400/400' },
  ],
  'Mainan & Hobi': [
    { name: 'LEGO Technic 42143 Ferrari Daytona SP3 3778 pcs', description: 'LEGO Technic seri ikonik Ferrari Daytona SP3, terdiri dari 3778 pcs, detail tinggi dengan suspensi fungsional. Untuk 18 tahun ke atas.', price: 2999000, stock: 20, image: 'https://picsum.photos/seed/legoferrari/400/400' },
    { name: 'Action Figure Gundam RX-78-2 MG Ver 3.0 1/100', description: 'Model kit Gundam RX-78-2 Master Grade Ver 3.0 skala 1/100, detail tinggi dengan inner frame lengkap. Grade: Master Grade.', price: 349000, stock: 40, image: 'https://picsum.photos/seed/gundam/400/400' },
    { name: 'RC Car Off-Road 1:18 4WD 45km/h Remote Control', description: 'Mobil RC off-road skala 1:18 dengan 4WD, kecepatan hingga 45km/h, suspensi independen, tahan benturan dan bisa di medan kasar.', price: 299000, stock: 55, image: 'https://picsum.photos/seed/rccar/400/400' },
    { name: 'Puzzle 1000 Pcs Pemandangan Alam Eropa 70x50cm', description: 'Puzzle 1000 pcs dengan gambar pemandangan alam Eropa yang indah, ukuran 70x50cm saat selesai, bahan karton premium anti jamur.', price: 149000, stock: 90, image: 'https://picsum.photos/seed/puzzle1000/400/400' },
    { name: 'Board Game UNO Flip Deluxe Edition Original', description: 'UNO Flip versi deluxe original dengan kartu flip deck ganda, kartu spesial, dan aturan bermain yang seru untuk 2-10 pemain.', price: 89000, stock: 120, image: 'https://picsum.photos/seed/unogame/400/400' },
    { name: 'Pop It Fidget Toy Squishy Anti Stress Jumbo XL', description: 'Pop it jumbo XL dengan banyak gelembung untuk ditekan, bahan silikon lembut berkualitas, membantu relaksasi dan fokus.', price: 49000, stock: 300, image: 'https://picsum.photos/seed/popit/400/400' },
  ],
  'Otomotif': [
    { name: 'Helm Full Face KYT TT Course Black Solid SNI', description: 'Helm full face KYT TT Course dengan standar SNI dan ECE, visor double, ventilasi baik, dan padding removable washable.', price: 599000, stock: 50, image: 'https://picsum.photos/seed/helmkytt/400/400' },
    { name: 'Oli Mesin Shell Helix Ultra 5W-40 Full Synthetic 4L', description: 'Oli mesin full synthetic Shell Helix Ultra 5W-40, perlindungan maksimal untuk mesin, cocok untuk kendaraan modern dan performa tinggi.', price: 199000, stock: 100, image: 'https://picsum.photos/seed/shelhelix/400/400' },
    { name: 'Karpet Mobil Bahan Premium Bludru 5D Full Set', description: 'Karpet mobil premium bahan bludru 5D anti slip, full set terdiri dari 5 pcs, bisa custom sesuai tipe mobil, mudah dibersihkan.', price: 349000, stock: 65, image: 'https://picsum.photos/seed/karpetrmbil/400/400' },
    { name: 'Car Charger 3 Port USB + Type-C 65W Fast Charging', description: 'Charger mobil 3 port dengan total output 65W, port USB-A x2 dan USB-C x1, mendukung PD dan QC 3.0 untuk fast charging.', price: 89000, stock: 200, image: 'https://picsum.photos/seed/carcharger/400/400' },
    { name: 'GPS Tracker Mobil Motor Real-Time 4G Anti Air', description: 'GPS tracker kendaraan 4G dengan tracking real-time, anti air IP67, peringatan overspeed, geofencing, dan riwayat perjalanan 90 hari.', price: 299000, stock: 75, image: 'https://picsum.photos/seed/gpstracker/400/400' },
    { name: 'Dashcam Full HD 1080P Wide Angle 170° Night Vision', description: 'Kamera dashcam full HD 1080P dengan sudut pandang 170°, night vision, loop recording, G-sensor, dan koneksi WiFi ke smartphone.', price: 449000, stock: 40, image: 'https://picsum.photos/seed/dashcam/400/400' },
  ],
}

async function main() {
  console.log('🌱 Seeding database...')

  // Admin user
  const adminPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@luxe.com' },
    update: {},
    create: { name: 'Admin Luxe', email: 'admin@luxe.com', password: adminPassword, role: 'ADMIN' },
  })
  console.log(`✅ Admin: ${admin.email}`)

  // Demo customer
  const custPassword = await bcrypt.hash('user123', 10)
  const customer = await prisma.user.upsert({
    where: { email: 'user@luxe.com' },
    update: {},
    create: { name: 'Budi Santoso', email: 'user@luxe.com', password: custPassword, role: 'CUSTOMER' },
  })
  console.log(`✅ Customer: ${customer.email}`)

  // Categories
  const catMap = {}
  for (const cat of categories) {
    const created = await prisma.category.upsert({
      where: { name: cat.name }, update: {}, create: cat,
    })
    catMap[cat.name] = created.id
    console.log(`  📁 Category: ${cat.name}`)
  }

  // Products
  let count = 0
  for (const [catName, products] of Object.entries(productsByCat)) {
    for (const p of products) {
      await prisma.product.create({
        data: { ...p, categoryId: catMap[catName] },
      })
      count++
    }
  }
  console.log(`✅ Created ${count} products`)
  console.log('\n🎉 Seeding complete!')
  console.log('   Admin:    admin@luxe.com / admin123')
  console.log('   Customer: user@luxe.com  / user123')
}

main().catch(console.error).finally(() => prisma.$disconnect())
