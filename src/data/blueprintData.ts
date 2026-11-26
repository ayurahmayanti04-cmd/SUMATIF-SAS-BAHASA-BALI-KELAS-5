import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas 5) Mata Pelajaran Bahasa Bali
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan 30 butir soal Pilihan Ganda Bahasa Bali
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Penganggé Tengenan',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi penggunaan penganggé tengenan aksara Bali pada kata berakhiran konsonan.',
    indikatorSoal:
      'Disajikan kalimat berbahasa Bali, peserta didik dapat menentukan jenis penganggé tengenan yang tepat untuk kata "yéh".',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Kaweruh Bali & Budi Pekerti',
    tujuanPembelajaran:
      'Peserta didik mengenal peninggalan sejarah dan objek wisata budaya Bali beserta letak kabupatennya.',
    indikatorSoal:
      'Disajikan ilustrasi dan pertanyaan mengenai objek wisata Gunung Kawi, peserta didik dapat menyebutkan kabupaten lokasi objek wisata tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Anggah-Ungguhing Basa',
    tujuanPembelajaran:
      'Peserta didik mampu menerapkan kosakata anggah-ungguhing basa Bali (basa alus) dengan tepat.',
    indikatorSoal:
      'Disajikan kalimat dan ilustrasi tentang hewan ternak "sampi", peserta didik dapat menentukan padanan basa alusnya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Anggah-Ungguhing Basa',
    tujuanPembelajaran:
      'Peserta didik mampu membedakan kruna alus dan kruna andap dalam kalimat berbahasa Bali.',
    indikatorSoal:
      'Disajikan kalimat berbahasa Bali, peserta didik dapat mengidentifikasi kata yang termasuk kruna alus pada kalimat tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Anggah-Ungguhing Basa',
    tujuanPembelajaran:
      'Peserta didik mampu mengalihbahasakan kalimat basa andap menjadi kalimat basa alus sesuai unggah-ungguh basa Bali.',
    indikatorSoal:
      'Disajikan kalimat sederhana berbahasa andap "I Mémé meli jukut", peserta didik dapat mengubahnya menjadi kalimat basa alus yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Penganggé Tengenan',
    tujuanPembelajaran:
      'Peserta didik mampu menemukan kata yang menggunakan penganggé tengenan dalam kalimat berbahasa Bali.',
    indikatorSoal:
      'Disajikan kalimat berbahasa Bali, peserta didik dapat menentukan kata yang mendapatkan penganggé tengenan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Penganggé Tengenan',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan penganggé tengenan suara sengau (-ng) dalam penulisan aksara Bali.',
    indikatorSoal:
      'Disajikan kalimat yang memuat kata "nyungkling", peserta didik dapat menentukan penganggé tengenan yang digunakan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Kruna & Lengkara',
    tujuanPembelajaran:
      'Peserta didik mampu mengelompokkan kosakata bahasa Bali sesuai jenis dan maknanya.',
    indikatorSoal:
      'Disajikan gambar dan daftar nama sayuran (sawi, bayem, kangkung, kecambah), peserta didik dapat menentukan kelompok katanya dalam bahasa Bali.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Sekar Alit / Kasusastraan',
    tujuanPembelajaran:
      'Peserta didik mengenal penggolongan karya sastra tembang Bali (Sekar Raré, Alit, Madya, Agung).',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi penggolongan pupuh ke dalam kelompok sekar tembang Bali.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Sekar Alit / Kasusastraan',
    tujuanPembelajaran:
      'Peserta didik mampu menganalisis guru wilang dan guru dingdong (padalingsa) pupuh Sekar Alit.',
    indikatorSoal:
      'Disajikan beberapa pilihan pola padalingsa, peserta didik dapat menentukan padalingsa pupuh Pucung yang benar.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Kaweruh Bali & Budi Pekerti',
    tujuanPembelajaran:
      'Peserta didik memahami nilai budi pekerti rajin belajar dalam kehidupan sehari-hari berbahasa Bali.',
    indikatorSoal:
      'Disajikan kalimat rumpang tentang upaya mencapai cita-cita, peserta didik dapat melengkapinya dengan kata kerja yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Kruna & Lengkara',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi bentuk kata jadian (kruna tiron) dalam kalimat bahasa Bali.',
    indikatorSoal:
      'Disajikan kalimat "Kopiné kaalap baan dadong", peserta didik dapat menentukan jenis kata bentukan pada kalimat tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Kaweruh Bali & Budi Pekerti',
    tujuanPembelajaran:
      'Peserta didik memahami makna kruna kria positif terkait ketekunan belajar.',
    indikatorSoal:
      'Disajikan kalimat rumpang mengenai sikap agar cepat pandai, peserta didik dapat menentukan kata yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Kaweruh Bali & Budi Pekerti',
    tujuanPembelajaran:
      'Peserta didik memahami kosakata sebab-akibat terkait kesehatan tubuh dalam bahasa Bali.',
    indikatorSoal:
      'Disajikan ilustrasi anak kehujanan dan kalimat rumpang, peserta didik dapat menentukan akibat dari bermain hujan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Kaweruh Bali & Budi Pekerti',
    tujuanPembelajaran:
      'Peserta didik memahami pentingnya makanan bergizi melalui kosakata bahasa Bali.',
    indikatorSoal:
      'Disajikan kalimat rumpang tentang menjaga kesehatan tubuh, peserta didik dapat memilih kata sifat makanan yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Kaweruh Bali & Budi Pekerti',
    tujuanPembelajaran:
      'Peserta didik mengenal lokasi pura bersejarah di Bali.',
    indikatorSoal:
      'Peserta didik dapat menyebutkan kabupaten tempat berdirinya Pura Gunung Kawi.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Anggah-Ungguhing Basa',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan basa alus anggota tubuh dalam bahasa Bali.',
    indikatorSoal:
      'Disajikan kalimat yang mengandung kata "batis", peserta didik dapat menentukan padanan basa alusnya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Kruna & Lengkara',
    tujuanPembelajaran:
      'Peserta didik mampu menggunakan kosakata alus panca indra dalam konteks kalimat.',
    indikatorSoal:
      'Disajikan kalimat tentang indra penglihatan ("nyingakin"), peserta didik dapat menentukan nama alat indra tersebut dalam basa alus.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Sekar Alit / Kasusastraan',
    tujuanPembelajaran:
      'Peserta didik mampu menafsirkan makna paribasa Bali (sesonggan) sesuai perilaku dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan ilustrasi perilaku anak yang rajin di tempat tetangga namun malas di rumah, peserta didik dapat memilih sesonggan yang sesuai.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Kaweruh Bali & Budi Pekerti',
    tujuanPembelajaran:
      'Peserta didik mengenal ciri geografis dan arsitektur pura peninggalan sejarah di Bali.',
    indikatorSoal:
      'Peserta didik dapat menentukan letak geografis Pura Gunung Kawi (abingé/tebing).',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Penganggé Tengenan',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi penganggé tengenan bisah pada kata berakhiran huruf "h".',
    indikatorSoal:
      'Disajikan kalimat yang memuat kata "bubuh", peserta didik dapat menentukan penganggé tengenan yang digunakan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Penganggé Tengenan',
    tujuanPembelajaran:
      'Peserta didik memahami nama dan fungsi penganggé tengenan aksara Bali.',
    indikatorSoal:
      'Peserta didik dapat menyebutkan nama penganggé tengenan untuk bunyi "r".',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Kaweruh Bali & Budi Pekerti',
    tujuanPembelajaran:
      'Peserta didik memahami kosakata keadaan alam dan waktu dalam bahasa Bali.',
    indikatorSoal:
      'Disajikan kalimat rumpang mengenai waktu bulan bersinar, peserta didik dapat melengkapinya dengan kata yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Kaweruh Bali & Budi Pekerti',
    tujuanPembelajaran:
      'Peserta didik mengenal nama-nama hari suci berdasarkan peredaran bulan dalam kalender Bali (Purnama dan Tilem).',
    indikatorSoal:
      'Peserta didik dapat menentukan nama hari saat bulan tidak tampak di langit.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Penganggé Tengenan',
    tujuanPembelajaran:
      'Peserta didik mengetahui jumlah jenis penganggé tengenan dalam tata tulis aksara Bali.',
    indikatorSoal:
      'Peserta didik dapat menyebutkan jumlah penganggé tengenan dalam aksara Bali.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Kruna & Lengkara',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi kruna kahanan (kata sifat) dalam kalimat berbahasa Bali.',
    indikatorSoal:
      'Disajikan kalimat berbahasa Bali, peserta didik dapat menentukan kata yang termasuk kruna kahanan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Penganggé Tengenan',
    tujuanPembelajaran:
      'Peserta didik memahami nama dan fungsi penganggé tengenan suara "ng" dalam aksara Bali.',
    indikatorSoal:
      'Peserta didik dapat menyebutkan nama penganggé tengenan "ng" pada aksara Bali.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Penganggé Tengenan',
    tujuanPembelajaran:
      'Peserta didik mampu menerapkan aturan penulisan aksara Bali menggunakan penganggé tengenan.',
    indikatorSoal:
      'Disajikan kata "pasar", peserta didik dapat menentukan penganggé tengenan yang tepat saat ditulis dengan aksara Bali.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Kaweruh Bali & Budi Pekerti',
    tujuanPembelajaran:
      'Peserta didik mengenal keadaan bulan saat Purnama dalam kosakata bahasa Bali.',
    indikatorSoal:
      'Disajikan ilustrasi bulan purnama dan kalimat rumpang, peserta didik dapat menentukan keadaan sinar bulan saat Purnama.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Anggah-Ungguhing Basa',
    tujuanPembelajaran:
      'Peserta didik mampu membedakan tingkatan basa andap, madya, alus, dan kasar untuk kata kerja sehari-hari.',
    indikatorSoal:
      'Disajikan kalimat memuat kata "ngajeng", peserta didik dapat menentukan padanan basa andapnya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan materi ${q.topic} dalam pelajaran Bahasa Bali.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan soal tentang ${q.topic}, peserta didik dapat menentukan jawaban yang paling tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('tengenan') || t.includes('aksara')) {
    return 'Penganggé Tengenan';
  }
  if (t.includes('anggah') || t.includes('basa')) {
    return 'Anggah-Ungguhing Basa';
  }
  if (t.includes('sekar') || t.includes('pupuh') || t.includes('sesonggan') || t.includes('paribasa')) {
    return 'Sekar Alit / Kasusastraan';
  }
  if (t.includes('kruna') || t.includes('lengkara')) {
    return 'Kruna & Lengkara';
  }
  return 'Kaweruh Bali & Budi Pekerti';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
