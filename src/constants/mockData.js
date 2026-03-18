export const INITIAL_TASKS = [
  {
    id: 1,
    title: "Laporan Praktikum Kimia Dasar",
    subject: "Kimia Dasar",
    description: "Buat laporan lengkap hasil praktikum titrasi",
    priority: "high",
    deadline: "2026-03-08",
    status: "in-progress",
    createdAt: "2026-03-01",
  },
  {
    id: 2,
    title: "Tugas Algoritma & Pemrograman",
    subject: "Algoritma",
    description: "Implementasi algoritma sorting dalam C++",
    priority: "high",
    deadline: "2026-03-10",
    status: "pending",
    createdAt: "2026-03-02",
  },
  {
    id: 3,
    title: "Essay Filsafat Ilmu",
    subject: "Filsafat Ilmu",
    description: "Tulis esai 1500 kata tentang epistemologi",
    priority: "medium",
    deadline: "2026-03-12",
    status: "pending",
    createdAt: "2026-03-02",
  },
  {
    id: 4,
    title: "Presentasi Manajemen Proyek",
    subject: "Manajemen Proyek",
    description: "Buat slide presentasi metodologi Agile",
    priority: "medium",
    deadline: "2026-03-17",
    status: "completed",
    createdAt: "2026-03-01",
  },
  {
    id: 5,
    title: "UTS Kalkulus II",
    subject: "Kalkulus II",
    description: "Persiapan ujian materi integral lipat",
    priority: "high",
    deadline: "2026-03-20",
    status: "pending",
    createdAt: "2026-03-03",
  },
];

export const INITIAL_NOTES = [
  {
    id: 1,
    title: "Catatan Kuliah Kimia - Titrasi",
    category: "Kimia Dasar",
    content:
      "Titrasi adalah metode analisis kuantitatif yang digunakan untuk menentukan konsentrasi larutan.\n\nJenis-jenis titrasi:\n• Titrasi asam-basa\n• Titrasi redoks\n• Titrasi kompleksometri\n\nRumus: M₁V₁ = M₂V₂",
    isPinned: true,
    createdAt: "2026-03-01",
  },
  {
    id: 2,
    title: "Big O Notation",
    category: "Algoritma",
    content:
      "Kompleksitas waktu algoritma:\n\nO(1) - Constant time\nO(log n) - Logarithmic\nO(n) - Linear\nO(n log n) - Linearithmic\nO(n²) - Quadratic\n\nSelalu optimasi untuk O(n log n) atau lebih baik.",
    isPinned: true,
    createdAt: "2026-03-02",
  },
  {
    id: 3,
    title: "Referensi Essay Filsafat",
    category: "Filsafat Ilmu",
    content:
      "Sumber referensi:\n1. Popper, K. (1959). The Logic of Scientific Discovery\n2. Kuhn, T.S. (1962). The Structure of Scientific Revolutions\n3. Lakatos, I. (1978). The Methodology of Scientific Research Programmes",
    isPinned: false,
    createdAt: "2026-03-03",
  },
];