import { Question } from '../types';
import gunungKawiImg from '../assets/images/gunung_kawi_bali_1795705039147.jpg';
import sampiTebaImg from '../assets/images/sampi_teba_bali_1795705039373.jpg';
import sayuranJangananImg from '../assets/images/sayuran_janganan_bali_1795705039400.jpg';
import anakHujanImg from '../assets/images/anak_hujan_bali_1795705041023.jpg';
import bulanPurnamaImg from '../assets/images/bulan_purnama_bali_1795705039693.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // --- PILIHAN GANDA BAHASA BALI (30 SOAL SESUAI DOKUMEN ASLI) ---
  {
    id: 1,
    type: 'pg',
    topic: 'Penganggé Tengenan',
    difficulty: 'Mudah',
    text: 'Masan ujan yéh goté makandengan ngranayang leguné mataluh. Kruna yéh patut nganggé tengenan....',
    options: [
      { id: 'A', text: 'Cecek' },
      { id: 'B', text: 'bisah' },
      { id: 'C', text: 'adeg-adeg' },
      { id: 'D', text: 'surang' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kruna "yéh" puput antuk aksara "h", dadosné ring aksara Bali patut nganggé penganggé tengenan bisah (h).',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Kaweruh Bali',
    difficulty: 'Mudah',
    text: 'Obyék wisata Gunung Kawi magenah ring Kabupatén....',
    imageUrl: gunungKawiImg,
    imageAlt: 'Ilustrasi Obyék Wisata Gunung Kawi ring Bali',
    options: [
      { id: 'A', text: 'Badung' },
      { id: 'B', text: 'Gianyar' },
      { id: 'C', text: 'Karangasem' },
      { id: 'D', text: 'Tabanan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Obyék wisata Gunung Kawi magenah ring Kecamatan Tampaksiring, Kabupatén Gianyar.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Anggah-Ungguhing Basa',
    difficulty: 'Mudah',
    text: 'I Pekak liyu pesan ngelah sampi di teba. Sampi basa alusné....',
    imageUrl: sampiTebaImg,
    imageAlt: 'Ilustrasi sampi ring teba',
    options: [
      { id: 'A', text: 'Kebo' },
      { id: 'B', text: 'Miso' },
      { id: 'C', text: 'banténg' },
      { id: 'D', text: 'godél' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ring anggah-ungguhing basa Bali, basa alus kruna "sampi" inggih punika "banténg".',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Anggah-Ungguhing Basa',
    difficulty: 'Mudah',
    text: 'Cokor I dadong kena tiuk ibi peteng. Sané nganggén kruna alus ring lengkara di ajeng....',
    options: [
      { id: 'A', text: 'Kena' },
      { id: 'B', text: 'Tuik' },
      { id: 'C', text: 'peteng' },
      { id: 'D', text: 'cokor' },
    ],
    correctAnswer: 'D',
    explanation:
      'Kruna "cokor" inggih punika basa alus saking batis (kaki).',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Anggah-Ungguhing Basa',
    difficulty: 'Sedang',
    text: 'I Mémé meli jukut. Lengkara ring ajeng yéning dadosang ke basa alus dadosné....',
    options: [
      { id: 'A', text: 'I biang numbas janganan' },
      { id: 'B', text: 'I Mémé meli janganan' },
      { id: 'C', text: 'I Biang meli janganan' },
      { id: 'D', text: 'I Mémé meli janganan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Basa alus saking "Mémé" = biang, "meli" = numbas, lan "jukut" = janganan. Dadosné "I biang numbas janganan".',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Penganggé Tengenan',
    difficulty: 'Sedang',
    text: 'Bapa sesai ngalih bé di pasih. Lengkara ring ajeng sané polih tengenan tuah kruna ....',
    options: [
      { id: 'A', text: 'Bapa' },
      { id: 'B', text: 'Sesai' },
      { id: 'C', text: 'pasih' },
      { id: 'D', text: 'bé' },
    ],
    correctAnswer: 'C',
    explanation:
      'Kruna "pasih" puput antuk aksara "h" sané kasurat nganggé penganggé tengenan bisah.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Penganggé Tengenan',
    difficulty: 'Sedang',
    text: 'Putu nyungkling negakin sepédo. Kruna nyungkling patut nganggé tengenan....',
    options: [
      { id: 'A', text: 'Surang' },
      { id: 'B', text: 'Bisah' },
      { id: 'C', text: 'cecek' },
      { id: 'D', text: 'adeg-adeg' },
    ],
    correctAnswer: 'C',
    explanation:
      'Kruna "nyungkling" madaging suara sengau "-ng" ring panguntat, dadosné nganggé tengenan cecek.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Kruna & Lengkara',
    difficulty: 'Mudah',
    text: 'Sawi, bayem, kangkung lan kecambah nika rumasuk soroh....',
    imageUrl: sayuranJangananImg,
    imageAlt: 'Ilustrasi sawi, bayem, kangkung, lan kecambah ring sok',
    options: [
      { id: 'A', text: 'janganan' },
      { id: 'B', text: 'ulam' },
      { id: 'C', text: 'sanganan' },
      { id: 'D', text: 'jukut' },
    ],
    correctAnswer: 'A',
    explanation:
      'Sawi, bayem, kangkung, miwah kecambah rumasuk soroh janganan (sayur-sayuran).',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Sekar Alit',
    difficulty: 'Mudah',
    text: 'Pupuh ngranjing ring soroh sekar....',
    options: [
      { id: 'A', text: 'Raré' },
      { id: 'B', text: 'Madya' },
      { id: 'C', text: 'Alit' },
      { id: 'D', text: 'Agung' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ring kasusastraan Bali tembang, pupuh utawi macepat ngranjing ring soroh Sekar Alit.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Sekar Alit',
    difficulty: 'Sukar',
    text: 'Ring sor puniki padalingsa pupuh Pucung sané patut inggih punika....',
    options: [
      { id: 'A', text: '12-u, 6-a, 8-i, 4-u, 8-a' },
      { id: 'B', text: '8-a, 8-i, 8-a, 8-u, 8-a, 4-i, 8-a' },
      { id: 'C', text: '4-u, 8-u, 6-a, 8-i, 4-u, 8-a' },
      { id: 'D', text: '8-u, 8-i, 8-a, 8-i, 8-a, 8-a' },
    ],
    correctAnswer: 'C',
    explanation:
      'Padalingsa pupuh Pucung kawangun antuk nem carik: 4-u, 8-u, 6-a, 8-i, 4-u, 8-a.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Budi Pekerti',
    difficulty: 'Mudah',
    text: 'Apang cita-citané tercapai iraga patut seleg....',
    options: [
      { id: 'A', text: 'malali' },
      { id: 'B', text: 'malajah' },
      { id: 'C', text: 'memancing' },
      { id: 'D', text: 'mamules' },
    ],
    correctAnswer: 'B',
    explanation:
      'Mangda cita-citané prasida kasidan, iraga patut seleg malajah (rajin belajar).',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Kruna & Lengkara',
    difficulty: 'Sedang',
    text: 'Kopiné kaalap baan dadong. Lengkara diarep manan lengkara....',
    options: [
      { id: 'A', text: 'Kruna kria' },
      { id: 'B', text: 'Kruna tiron' },
      { id: 'C', text: 'kruna polah' },
      { id: 'D', text: 'kruna satma' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kruna "kaalap" sampun polih pengater "ka-" saking kruna lingga "alap", dadosné rumasuk Kruna tiron.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Budi Pekerti',
    difficulty: 'Mudah',
    text: 'Apang énggal bisa tur dueg patut seleg.....',
    options: [
      { id: 'A', text: 'malajah' },
      { id: 'B', text: 'malali' },
      { id: 'C', text: 'mamules' },
      { id: 'D', text: 'ngemaling' },
    ],
    correctAnswer: 'A',
    explanation:
      'Mangda énggal bisa tur dueg, sisia patut seleg malajah.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Kaweruh Umum & Kesehatan',
    difficulty: 'Mudah',
    text: 'Tusing dadi maujan-ujanan krana ngaé.....',
    imageUrl: anakHujanImg,
    imageAlt: 'Ilustrasi anak alit maujan-ujanan',
    options: [
      { id: 'A', text: 'siteng' },
      { id: 'B', text: 'gelem' },
      { id: 'C', text: 'seger' },
      { id: 'D', text: 'Rahayu' },
    ],
    correctAnswer: 'B',
    explanation:
      'Maujan-ujanan prasida ngranayang awaké dingin tur gelem (sakit).',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Kaweruh Umum & Kesehatan',
    difficulty: 'Mudah',
    text: 'Apang iraga seger tur séhat iraga patut ngajeng ajengan sané.....',
    options: [
      { id: 'A', text: 'pasil' },
      { id: 'B', text: 'bergisi' },
      { id: 'C', text: 'lalah' },
      { id: 'D', text: 'masem' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ajengan sané bergisi ngawinang angga sarira seger tur séhat.',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Kaweruh Bali',
    difficulty: 'Mudah',
    text: 'Pura Gunung Kawi magenah ring kabupatén....',
    options: [
      { id: 'A', text: 'Tabanan' },
      { id: 'B', text: 'Badung' },
      { id: 'C', text: 'Denpasar' },
      { id: 'D', text: 'Gianyar' },
    ],
    correctAnswer: 'D',
    explanation:
      'Pura Gunung Kawi magenah ring Tampaksiring, Kabupatén Gianyar.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Anggah-Ungguhing Basa',
    difficulty: 'Mudah',
    text: 'Putu batisné kena dui de sekolah, kruna batis basa alusné....',
    options: [
      { id: 'A', text: 'cangkir' },
      { id: 'B', text: 'cokor' },
      { id: 'C', text: 'Kikil' },
      { id: 'D', text: 'Tangan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Basa alus saking kruna "batis" inggih punika "cokor".',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Anggah-Ungguhing Basa',
    difficulty: 'Mudah',
    text: 'I Peka suba tua tur tusing nyingakin. Ané anggon nyingakin tuah ....',
    options: [
      { id: 'A', text: 'cunguh' },
      { id: 'B', text: 'kuping' },
      { id: 'C', text: 'untu' },
      { id: 'D', text: 'panyingakan' },
    ],
    correctAnswer: 'D',
    explanation:
      'Ané kaanggén nyingakin (melihat) inggih punika mata utawi basa alusné "panyingakan".',
  },
  {
    id: 19,
    type: 'pg',
    topic: 'Paribasa / Sesonggan',
    difficulty: 'Sukar',
    text: 'Putu Adi jemet pesané matetulung di pisaga nanging melianan yéning jumané mayus pisan magarapan. Sekadi Sesonggan ....',
    options: [
      { id: 'A', text: 'angkabin barong somi' },
      { id: 'B', text: 'abias pasih' },
      { id: 'C', text: 'payuk prungpung bolong' },
      { id: 'D', text: 'blakas mangan di pisaga' },
    ],
    correctAnswer: 'D',
    explanation:
      'Sesonggan "blakas mangan di pisaga" suksmané anak sané jemet nulungin di pisaga nanging mayus magarapan ring umahné pedidi.',
  },
  {
    id: 20,
    type: 'pg',
    topic: 'Kaweruh Bali',
    difficulty: 'Sedang',
    text: 'Gunung Kawi punika purané magenah ring....',
    options: [
      { id: 'A', text: 'abingé' },
      { id: 'B', text: 'gunungé' },
      { id: 'C', text: 'tukadé' },
      { id: 'D', text: 'setrané' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pura Gunung Kawi kasub antuk candi-candinyané sané kapahat ring abingé (tebing).',
  },
  {
    id: 21,
    type: 'pg',
    topic: 'Penganggé Tengenan',
    difficulty: 'Mudah',
    text: 'Bubuh sagu marasa manis pesané. Kruna bubuh nganggé tengenan ....',
    options: [
      { id: 'A', text: 'Cecek' },
      { id: 'B', text: 'Bisah' },
      { id: 'C', text: 'adeg-adeg' },
      { id: 'D', text: 'taléng' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kruna "bubuh" puput antuk aksara "h", dadosné nganggé penganggé tengenan Bisah.',
  },
  {
    id: 22,
    type: 'pg',
    topic: 'Penganggé Tengenan',
    difficulty: 'Mudah',
    text: 'Penganggé tengenan “r” madan....',
    options: [
      { id: 'A', text: 'Cecek' },
      { id: 'B', text: 'Bisah' },
      { id: 'C', text: 'surang' },
      { id: 'D', text: 'adeg-adeg' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ring aksara Bali, penganggé tengenan suara "r" ring panguntat kruna/wanda madan surang.',
  },
  {
    id: 23,
    type: 'pg',
    topic: 'Kaweruh Alam',
    difficulty: 'Mudah',
    text: 'Bulané masunar nuju langité....',
    options: [
      { id: 'A', text: 'Galang' },
      { id: 'B', text: 'Masunar' },
      { id: 'C', text: 'lemah' },
      { id: 'D', text: 'peteng' },
    ],
    correctAnswer: 'D',
    explanation:
      'Bulané masunar nuju langité peteng (malam hari).',
  },
  {
    id: 24,
    type: 'pg',
    topic: 'Kaweruh Bali & Alam',
    difficulty: 'Sedang',
    text: 'Nuju dina napi bulané tusing ngenah ....',
    options: [
      { id: 'A', text: 'Purnama' },
      { id: 'B', text: 'Tilem' },
      { id: 'C', text: 'Lemah' },
      { id: 'D', text: 'peteng' },
    ],
    correctAnswer: 'B',
    explanation:
      'Dina Tilem inggih punika ritatkala bulané padem utawi tusing ngenah ring langité.',
  },
  {
    id: 25,
    type: 'pg',
    topic: 'Penganggé Tengenan',
    difficulty: 'Sedang',
    text: 'Penganggé tengenan liuné ada....',
    options: [
      { id: 'A', text: '5' },
      { id: 'B', text: '7' },
      { id: 'C', text: '4' },
      { id: 'D', text: '6' },
    ],
    correctAnswer: 'C',
    explanation:
      'Penganggé tengenan ring aksara Bali liuné ada 4, inggih punika: Cecek (ng), Surang (r), Bisah (h), lan Adeg-adeg.',
  },
  {
    id: 26,
    type: 'pg',
    topic: 'Kruna & Lengkara',
    difficulty: 'Sedang',
    text: 'I Pekak tuah suba sengkok uling cerik. Sané rumasuk kruna kahanan di lengkara di arep....',
    options: [
      { id: 'A', text: 'uling' },
      { id: 'B', text: 'Putu' },
      { id: 'C', text: 'Séngkok' },
      { id: 'D', text: 'cerik' },
    ],
    correctAnswer: 'C',
    explanation:
      'Kruna kahanan (kata sifat/keadaan) ring lengkara punika inggih punika "Séngkok".',
  },
  {
    id: 27,
    type: 'pg',
    topic: 'Penganggé Tengenan',
    difficulty: 'Mudah',
    text: 'Penganggé tengenan "ng" ring aksara Bali madan....',
    options: [
      { id: 'A', text: 'surang' },
      { id: 'B', text: 'bisah' },
      { id: 'C', text: 'cecek' },
      { id: 'D', text: 'adeg-adeg' },
    ],
    correctAnswer: 'C',
    explanation:
      'Penganggé tengenan suara "ng" ring aksara Bali madan cecek.',
  },
  {
    id: 28,
    type: 'pg',
    topic: 'Penganggé Tengenan',
    difficulty: 'Sedang',
    text: 'Kruna "pasar" yéning kasurat nganggé aksara Bali patut nganggé penganggé tengenan....',
    options: [
      { id: 'A', text: 'cecek' },
      { id: 'B', text: 'surang' },
      { id: 'C', text: 'bisah' },
      { id: 'D', text: 'ulu' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kruna "pasar" puput antuk aksara "r", dadosné kasurat nganggé penganggé tengenan surang.',
  },
  {
    id: 29,
    type: 'pg',
    topic: 'Kaweruh Bali & Alam',
    difficulty: 'Mudah',
    text: 'Nuju dina Purnama bulané ngenah....',
    imageUrl: bulanPurnamaImg,
    imageAlt: 'Ilustrasi bulan purnama galang ring langité',
    options: [
      { id: 'A', text: 'remrem' },
      { id: 'B', text: 'peteng' },
      { id: 'C', text: 'galang' },
      { id: 'D', text: 'ilang' },
    ],
    correctAnswer: 'C',
    explanation:
      'Nuju dina Purnama bulané ngenah bunder tur masunar galang apadang.',
  },
  {
    id: 30,
    type: 'pg',
    topic: 'Anggah-Ungguhing Basa',
    difficulty: 'Sedang',
    text: 'I Bapa ngajeng nasi di paon. Kruna ngajeng basa andapné....',
    options: [
      { id: 'A', text: 'nunas' },
      { id: 'B', text: 'madaar' },
      { id: 'C', text: 'ngamah' },
      { id: 'D', text: 'ngrayunan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ring anggah-ungguhing basa Bali, kruna andap saking "ngajeng" inggih punika "madaar" (ngamah = basa kasar, nrayunan/nunas = alus).',
  },
];
