/**
 * LokaNusa Cultural & Tourism Dataset
 * 6 Wilayah Utama Nusantara: Sumatera, Jawa, Bali & Nusa Tenggara, Kalimantan, Sulawesi, Papua & Maluku
 */

const REGIONS = [
  {
    id: 'sumatera',
    name: 'Sumatera',
    tagline: 'Ranah Minang, Danau Purba & Warisan Melayu',
    description:
      'Pulau barat Nusantara yang kaya akan budaya Melayu, Batak, Minangkabau, dan Aceh. Terkenal dengan arsitektur Rumah Gadang beratap gonjong, sistem kekerabatan matrilineal, serta lanskap Bukit Barisan.',
    tribes: 'Minangkabau, Batak, Melayu, Aceh',
    house: 'Rumah Gadang & Rumah Bolon',
    culinary: 'Rendang, Pempek, Mie Aceh',
    dance: 'Tari Piring, Tari Saman, Tor-Tor',
    instrumentId: 'angklung',
    highlightDestId: 'rumah-gadang',
  },
  {
    id: 'jawa',
    name: 'Jawa',
    tagline: 'Jantung Peradaban Candi, Batik & Karawitan',
    description:
      'Pulau dengan perpaduan harmonis antara warisan kerajaan Hindu-Buddha, tradisi keraton, seni batik tulis, pewayangan, serta pesona gunung berapi aktif yang subur.',
    tribes: 'Jawa, Sunda, Betawi, Madura',
    house: 'Joglo & Imah Julang Ngapak',
    culinary: 'Gudeg, Rawon, Soto Betawi',
    dance: 'Tari Bedhaya, Jaipong, Reog Ponorogo',
    instrumentId: 'gamelan',
    highlightDestId: 'borobudur',
  },
  {
    id: 'bali-nusra',
    name: 'Bali & Nusa Tenggara',
    tagline: 'Pulau Dewata, Subak & Harmoni Bahari Timur',
    description:
      'Kawasan yang memikat dunia melalui filosofi Tri Hita Karana di Bali, sistem pengairan Subak, kain tenun ikat Sumba, hingga denting dawai Sasando dari Pulau Rote.',
    tribes: 'Bali, Sasak, Sumbawa, Manggarai, Rote',
    house: 'Bale Bali & Mbaru Niang (Wae Rebo)',
    culinary: 'Ayam Betutu, Ayam Taliwang, Se’i Sapi',
    dance: 'Tari Kecak, Tari Pendet, Caci',
    instrumentId: 'rindik',
    highlightDestId: 'ulun-danu',
  },
  {
    id: 'kalimantan',
    name: 'Kalimantan',
    tagline: 'Jantung Hutan Hujan, Sungai & Tradisi Dayak',
    description:
      'Bumi Borneo yang dialiri sungai-sungai raksasa seperti Mahakam dan Kapuas. Kehidupan masyarakatnya lekat dengan rumah panjang Lamin, pasar terapung, serta seni ukir perisai dan kecapi Sape.',
    tribes: 'Dayak (Ngaju, Kenyah, Iban), Banjar, Kutai',
    house: 'Rumah Betang / Lamin',
    culinary: 'Soto Banjar, Ikan Patin Baubar, Juhu Singkah',
    dance: 'Tari Hudoq, Tari Giring-Giring',
    instrumentId: 'sape',
    highlightDestId: 'lamin-mahakam',
  },
  {
    id: 'sulawesi',
    name: 'Sulawesi',
    tagline: 'Negeri di Atas Awan, Pinisi & Adat Toraja',
    description:
      'Pulau berbentuk huruf K yang menyimpan tradisi bahari pelaut Bugis-Makassar pembuat kapal Pinisi, sekaligus warisan arsitektur Tongkonan dan upacara Rambu Solo di dataran tinggi Toraja.',
    tribes: 'Bugis, Makassar, Toraja, Minahasa, Buton',
    house: 'Tongkonan & Balla Lompoa',
    culinary: 'Coto Makassar, Tinutuan, Kapurung',
    dance: 'Tari Pakarena, Tari Ma’gellu, Kabasaran',
    instrumentId: 'sasando',
    highlightDestId: 'tana-toraja',
  },
  {
    id: 'papua-maluku',
    name: 'Papua & Maluku',
    tagline: 'Surga Karst Timur, Rempah & Ritme Tifa',
    description:
      'Gerbang timur Indonesia yang menjadi rumah bagi gugusan karst Raja Ampat, tradisi ukiran kayu Asmat, rumah Honai di Pegunungan Tengah, serta sejarah Kepulauan Rempah Maluku.',
    tribes: 'Dani, Asmat, Biak, Ambon, Ternate',
    house: 'Honai & Baileo',
    culinary: 'Papeda Kuah Kuning, Ikan Bakar Colo-Colo',
    dance: 'Tari Yospan, Tari Cakalele, Tari Sajojo',
    instrumentId: 'tifa',
    highlightDestId: 'raja-ampat',
  },
];

const DESTINATIONS = [
  {
    id: 'rumah-gadang',
    title: 'Istano Basa & Nagari Rumah Gadang',
    regionId: 'sumatera',
    regionLabel: 'Sumatera',
    province: 'Tanah Datar, Sumatera Barat',
    categories: ['adat', 'sejarah'],
    categoryLabel: 'Adat & Sejarah',
    image: 'assets/images/sumatera-gadang.jpg',
    caption: 'Arsitektur atap gonjong Rumah Gadang Minangkabau di bawah kabut pagi Bukit Barisan.',
    summary:
      'Simbol budaya matrilineal Minangkabau dengan atap gonjong menjulang menyerupai tanduk kerbau dan ukiran filosofis alam takambang jadi guru.',
    description:
      'Rumah Gadang bukan sekadar hunian tradisional masyarakat Minangkabau, melainkan pusat musyawarah adat, pewarisan nilai, dan identitas kaum ibu dalam sistem matrilineal. Setiap ukiran kayu di dindingnya memuat pepatah petitih tentang keselarasan manusia dengan alam.',
    highlights: 'Atap ijuk gonjong tahan gempa, ukiran motif flora Minang, dan panorama lembah hijau Sumatera Barat.',
    culinary: 'Rendang Daging, Sate Padang, Teh Talua',
    bestTime: 'April – Oktober (musim cerah pagi hari)',
    etiquette: 'Berpakaian sopan saat memasuki kawasan istana adat dan melepas alas kaki di ruang utama.',
    narration:
      'Istano Basa dan Nagari Rumah Gadang di Sumatera Barat merupakan mahakarya arsitektur vernakular Minangkabau. Atapnya yang melengkung runcing disebut gonjong, terinspirasi dari tanduk kerbau serta layar perahu, dengan konstruksi pasak kayu yang lentur menghadapi gempa.',
  },
  {
    id: 'borobudur',
    title: 'Candi Borobudur & Lembah Kedu',
    regionId: 'jawa',
    regionLabel: 'Jawa',
    province: 'Magelang, Jawa Tengah',
    categories: ['sejarah', 'adat'],
    categoryLabel: 'Sejarah & Candi',
    image: 'assets/images/jawa-borobudur.jpg',
    caption: 'Stupa batu vulkanik Candi Borobudur bermandikan cahaya fajar di tengah kabut Lembah Kedu.',
    summary:
      'Monumen Buddha terbesar di dunia dari abad ke-8 Dinasti Syailendra dengan 2.672 panel relief kisah kebijaksanaan dan 504 arca Buddha.',
    description:
      'Dibangun dari jutaan balok batu andesit tanpa perekat semen, Candi Borobudur merepresentasikan kosmologi tiga tingkatan spiritual: Kamadhatu, Rupadhatu, dan Arupadhatu. Kawasan sekitarnya juga hidup dengan seni karawitan gamelan, batik tulis, dan gerabah.',
    highlights: 'Panorama matahari terbit dari perbukitan Menoreh, relief Karmawibhangga, dan stupa berlubang terawang.',
    culinary: 'Mangut Beong, Kupat Tahu Magelang, Wedang Ronde',
    bestTime: 'Mei – September (pukul 05.30–08.30 WIB)',
    etiquette: 'Gunakan alas kaki khusus upanat saat naik ke struktur candi dan hindari memanjat atau menyentuh stupa.',
    narration:
      'Candi Borobudur di Jawa Tengah dibangun pada abad kedelapan oleh Dinasti Syailendra. Monumen megah ini tersusun dari batu vulkanik yang dipahat menjadi ribuan relief kehidupan dan ratusan stupa, menjadikannya salah satu situs warisan dunia UNESCO paling ikonik di Asia Tenggara.',
  },
  {
    id: 'ulun-danu',
    title: 'Pura Ulun Danu Beratan',
    regionId: 'bali-nusra',
    regionLabel: 'Bali & Nusa Tenggara',
    province: 'Tabanan, Bali',
    categories: ['sejarah', 'alam', 'adat'],
    categoryLabel: 'Wisata Alam & Adat',
    image: 'assets/images/bali-ulundanu.jpg',
    caption: 'Kompleks Pura Meru bertingkat di tepian Danau Beratan Bedugul yang tenang berkabut.',
    summary:
      'Pura suci pemujaan Dewi Danu di atas Danau Beratan yang menjadi pusat spiritual sistem irigasi tradisional Subak Bali.',
    description:
      'Terletak di dataran tinggi sejuk Bedugul pada ketinggian 1.200 meter, Pura Ulun Danu Beratan memadukan kesakralan arsitektur Hindu Bali dengan keindahan danau vulkanik. Keberadaannya mencerminkan konsep Tri Hita Karana—harmoni antara manusia, Tuhan, dan alam.',
    highlights: 'Meru tumpang sebelas di atas permukaan air, taman bunga dataran tinggi, dan kabut pagi pegunungan.',
    culinary: 'Ayam Betutu, Lawar Bali, Kopi Kintamani',
    bestTime: 'Juni – September pada pagi hari',
    etiquette: 'Kenakan kain kamen dan selendang di area pura serta jaga ketenangan saat upacara persembahyangan berlangsung.',
    narration:
      'Pura Ulun Danu Beratan di Tabanan, Bali, adalah tempat pemujaan untuk Dewi Danu, dewi kesuburan dan penguasa danau. Arsitektur atap ijuk bertingkat atau meru tampak mengapung anggun di atas air danau pegunungan yang jernih.',
  },
  {
    id: 'lamin-mahakam',
    title: 'Kampung Budaya Lamin & Sungai Mahakam',
    regionId: 'kalimantan',
    regionLabel: 'Kalimantan',
    province: 'Kutai Kartanegara, Kalimantan Timur',
    categories: ['adat', 'alam'],
    categoryLabel: 'Adat & Alam Sungai',
    image: 'assets/images/kalimantan-lamin.jpg',
    caption: 'Rumah panggung ukiran Dayak dan perahu warna-warni di tepian sungai hutan hujan Kalimantan.',
    summary:
      'Rumah panjang komunal suku Dayak berbahan kayu ulin berukir motif enggang dan naga di tepi aliran sungai hutan hujan tropis Borneo.',
    description:
      'Rumah Lamin melambangkan semangat gotong royong dan kebersamaan keluarga besar masyarakat Dayak. Dinding dan tiang penyangganya dipahat dari kayu besi (ulin) dengan warna dasar putih, merah, dan hitam yang melambangkan kesucian, keberanian, serta keteduhan.',
    highlights: 'Ukiran totem burung Enggang, perahu ces tradisional di tepi sungai, serta pertunjukan tari Hudoq dan petikan Sape.',
    culinary: 'Ikan Jelawat Bakar, Nasi Bekepor, Sayur Umbut Rotan',
    bestTime: 'Juni – Oktober saat debit sungai stabil',
    etiquette: 'Minta izin pemandu adat sebelum memotret upacara atau benda pusaka di dalam rumah Lamin.',
    narration:
      'Kampung Budaya Lamin di tepian Sungai Mahakam, Kalimantan Timur, memperlihatkan ketangguhan arsitektur rumah panjang kayu ulin masyarakat Dayak. Ukiran burung enggang dan alunan alat musik Sape menjadi penjaga warisan leluhur di jantung hutan hujan Borneo.',
  },
  {
    id: 'tana-toraja',
    title: 'Desa Adat Tongkonan Kete Kesu',
    regionId: 'sulawesi',
    regionLabel: 'Sulawesi',
    province: 'Toraja Utara, Sulawesi Selatan',
    categories: ['adat', 'sejarah'],
    categoryLabel: 'Adat & Warisan',
    image: 'assets/images/sulawesi-toraja.jpg',
    caption: 'Deretan rumah adat Tongkonan beratap melengkung bak perahu dengan ukiran Pa’ssura di Tana Toraja.',
    summary:
      'Perkampungan adat berusia ratusan tahun di pegunungan Toraja dengan rumah Tongkonan, lumbung Alang, dan tradisi pemakaman tebing batu.',
    description:
      'Tongkonan berasal dari kata "tongkon" yang berarti duduk bersama. Atapnya yang melengkung tajam menyerupai perahu leluhur selalu menghadap ke utara, dihiasi ukiran geometris Pa’ssura berwarna merah, kuning, hitam, dan putih yang sarat filosofi kehidupan.',
    highlights: 'Deretan Tongkonan dan lumbung padi Alang, tebing makam kuno, serta pemandangan sawah terasering berkabut.',
    culinary: 'Pa’piong (daging/ikan dalam bambu), Kapurung, Kopi Toraja',
    bestTime: 'Juli – Oktober saat musim upacara adat dan cuaca cerah',
    etiquette: 'Hormati prosesi adat yang sedang berlangsung dan ikuti arahan tokoh adat lokal saat mengunjungi situs sakral.',
    narration:
      'Desa Adat Tongkonan di Tana Toraja, Sulawesi Selatan, merupakan warisan budaya yang hidup selama berabad-abad. Bentuk atapnya yang menjulang melengkung menyerupai perahu mengingatkan pada perjalanan leluhur bahari masyarakat Toraja.',
  },
  {
    id: 'raja-ampat',
    title: 'Gugusan Karst Piaynemo Raja Ampat',
    regionId: 'papua-maluku',
    regionLabel: 'Papua & Maluku',
    province: 'Raja Ampat, Papua Barat Daya',
    categories: ['alam', 'adat'],
    categoryLabel: 'Wisata Alam & Bahari',
    image: 'assets/images/papua-rajaampat.jpg',
    caption: 'Pulau-pulau karst hijau dan laguna biru toska Piaynemo di jantung Segitiga Terumbu Karang Dunia.',
    summary:
      'Surga keanekaragaman hayati laut dunia dengan gugusan bukit karst di atas laguna toska dan kearifan lokal Sasi Laut masyarakat adat Papua.',
    description:
      'Raja Ampat menyimpan lebih dari 75% spesies karang dunia. Kelestarian alamnya terjaga berkat tradisi Sasi Laut—hukum adat masyarakat setempat yang melarang penangkapan hasil laut pada waktu tertentu agar ekosistem pulih secara alami.',
    highlights: 'Puncak pandang karst Piaynemo, terumbu karang dangkal sejernih kaca, dan desa wisata bahari Arborek.',
    culinary: 'Papeda Ikan Kuah Kuning, Udang Selingkuh, Sagu Bakar',
    bestTime: 'Oktober – April saat perairan tenang',
    etiquette: 'Gunakan tabir surya ramah terumbu karang, jangan menginjak karang, dan patuhi aturan adat Sasi Laut.',
    narration:
      'Gugusan Karst Piaynemo di Raja Ampat, Papua Barat Daya, adalah permata bahari di bagian timur Indonesia. Selain keindahan laguna biru toska, masyarakat adat Papua menjaga kelestarian lautnya melalui tradisi konservasi leluhur bernama Sasi.',
  },
];

const HERITAGE_TREASURES = [
  {
    badge: 'Wastra & Kriya',
    title: 'Batik Tulis & Wayang Kulit',
    origin: 'Jawa • Diakui UNESCO',
    desc: 'Kain bermalam yang digambar dengan canting penuh kesabaran serta seni teater bayangan yang menuturkan epos Mahabharata dan Ramayana.',
    motif: 'kawung',
  },
  {
    badge: 'Seni Pertunjukan',
    title: 'Tari Saman & Tari Kecak',
    origin: 'Aceh & Bali',
    desc: 'Harmoni gerak serempak "Tarian Seribu Tangan" dari Dataran Tinggi Gayo serta paduan suara vokal "Cak" puluhan penari di tebing Uluwatu.',
    motif: 'parang',
  },
  {
    badge: 'Tenun & Bahari',
    title: 'Tenun Ikat & Kapal Pinisi',
    origin: 'Nusa Tenggara & Sulawesi Selatan',
    desc: 'Benang kapas pewarna alami yang ditenun berbulan-bulan di Sumba dan Flores, bersanding dengan teknologi kapal layar kayu legendaris pelaut Bugis.',
    motif: 'ikat',
  },
  {
    badge: 'Gastronomi Nusantara',
    title: 'Rendang, Papeda & Soto Nusantara',
    origin: 'Lintas Pulau Indonesia',
    desc: 'Kekayaan rempah Nusantara yang menyatu dalam masakan lambat santan Minang hingga olahan sagu kuah kunyit khas Indonesia Timur.',
    motif: 'tumpal',
  },
];

const QUIZ_QUESTIONS = [
  {
    question: 'Sistem konservasi laut tradisional masyarakat adat Papua dan Maluku yang melarang pengambilan hasil laut pada periode tertentu disebut...',
    options: ['Subak', 'Sasi Laut', 'Awig-awig', 'Panglima Laot'],
    answer: 1,
    explanation: 'Sasi Laut adalah kearifan lokal adat Papua dan Maluku untuk menjaga regenerasi biota laut secara berkelanjutan.',
  },
  {
    question: 'Atap Rumah Gadang di Sumatera Barat yang melengkung runcing menyerupai tanduk kerbau disebut...',
    options: ['Joglo', 'Meru', 'Gonjong', 'Tongkonan'],
    answer: 2,
    explanation: 'Gonjong adalah ciri khas atap Rumah Gadang Minangkabau yang melambangkan ketangguhan dan penghormatan kepada leluhur.',
  },
  {
    question: 'Alat musik petik dari Pulau Rote (NTT) yang memanfaatkan daun lontar sebagai resonator alami adalah...',
    options: ["Sape'", 'Kolintang', 'Sasando', 'Kecapi'],
    answer: 2,
    explanation: 'Sasando adalah instrumen dawai khas Pulau Rote dengan wadah resonansi berbentuk kipas dari anyaman daun lontar.',
  },
  {
    question: 'Candi Borobudur dibangun pada abad ke-8 oleh dinasti mana?',
    options: ['Dinasti Majapahit', 'Dinasti Syailendra', 'Dinasti Singasari', 'Dinasti Sriwijaya'],
    answer: 1,
    explanation: 'Candi Borobudur didirikan pada masa pemerintahan Dinasti Syailendra di Jawa Tengah sekitar abad ke-8 hingga ke-9 Masehi.',
  },
  {
    question: 'Dalam kosmologi rumah adat Tongkonan di Tana Toraja, bagian depan rumah selalu menghadap ke arah...',
    options: ['Selatan', 'Barat', 'Utara', 'Timur'],
    answer: 2,
    explanation: 'Tongkonan selalu menghadap ke Utara karena dalam kepercayaan Aluk Todolo, arah utara adalah tempat bersemayamnya Puang Matua (Sang Pencipta).',
  },
];

window.LOKANUSA_DATA = {
  REGIONS,
  DESTINATIONS,
  HERITAGE_TREASURES,
  QUIZ_QUESTIONS,
};
