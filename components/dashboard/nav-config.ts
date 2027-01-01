import {
  ArrowLeftRight,
  BadgeCheck,
  BookOpen,
  Bot,
  Boxes,
  Calculator,
  ChartColumn,
  ChartLine,
  ClipboardList,
  Factory,
  Images,
  LayoutDashboard,
  Megaphone,
  Package,
  PiggyBank,
  Plug,
  Receipt,
  ScrollText,
  Settings2,
  ShieldCheck,
  ShoppingCart,
  Target,
  TrendingUp,
  Wallet,
  Wheat,
  type LucideIcon,
} from "lucide-react";

export type NavPage = {
  title: string;
  url: string;
  icon: LucideIcon;
  /** One line shown under the page title. */
  description: string;
  /** What the page will do; shown while the module is still being built. */
  planned?: string[];
};

export type NavSection = {
  title: string;
  icon: LucideIcon;
  items: NavPage[];
};

export const NAV_OVERVIEW: NavPage[] = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
    description: "Ringkasan penjualan, laba, stok, dan performa iklan hari ini.",
  },
  {
    title: "Agen AI",
    url: "/dashboard/agent",
    icon: Bot,
    description: "Tulis tujuan usaha, agen menyusun rencana dan menjalankan langkahnya.",
    planned: [
      "Input tujuan dalam bahasa sehari-hari, contoh: jual 300 botol bulan ini",
      "Timeline langkah agen: rencana, tool yang dipanggil, dan hasilnya",
      "Riwayat run agen beserta status dan biaya token",
    ],
  },
  {
    title: "Kotak Persetujuan",
    url: "/dashboard/approvals",
    icon: ShieldCheck,
    description: "Aksi berisiko dari agen menunggu keputusan Anda sebelum dijalankan.",
    planned: [
      "Kartu aksi berisi alasan agen, dampak angka, dan sisa anggaran",
      "Setujui, ubah parameter (mis. budget), atau tolak dengan alasan",
      "Riwayat keputusan untuk audit",
    ],
  },
];

export const NAV_SECTIONS: NavSection[] = [
  {
    title: "Keuangan",
    icon: Wallet,
    items: [
      {
        title: "Transaksi",
        url: "/dashboard/finance/transactions",
        icon: ArrowLeftRight,
        description: "Catat pemasukan dan pengeluaran; jurnal dibuat otomatis.",
        planned: [
          "Input cepat penjualan, pembelian, dan pengeluaran",
          "Draf transaksi dari foto nota (dibuat agen, diposting setelah dikonfirmasi)",
          "Biaya iklan harian tercatat otomatis dari Meta/Google Ads",
        ],
      },
      {
        title: "Anggaran",
        url: "/dashboard/finance/budgets",
        icon: PiggyBank,
        description: "Batas pengeluaran bulanan per kategori, termasuk iklan.",
        planned: [
          "Anggaran per kategori: bahan baku, operasional, iklan",
          "Peringatan saat pemakaian mendekati batas",
          "Plafon iklan bulanan yang dipakai guardrail agen",
        ],
      },
      {
        title: "Laba-Rugi",
        url: "/dashboard/finance/profit-loss",
        icon: TrendingUp,
        description: "Pendapatan dikurangi HPP, biaya operasional, dan biaya iklan.",
        planned: [
          "Laporan laba-rugi per bulan",
          "Rincian laba bersih per produk setelah biaya iklan teratribusi",
          "Ekspor PDF/Excel",
        ],
      },
      {
        title: "Arus Kas",
        url: "/dashboard/finance/cash-flow",
        icon: Receipt,
        description: "Uang masuk dan keluar beserta saldo kas dari waktu ke waktu.",
        planned: ["Grafik arus kas harian dan bulanan", "Proyeksi saldo dari rencana pembelian dan iklan"],
      },
    ],
  },
  {
    title: "Produk & Stok",
    icon: Package,
    items: [
      {
        title: "Produk & Resep",
        url: "/dashboard/products",
        icon: Boxes,
        description: "Master produk jadi, resep bahan baku, dan HPP otomatis.",
        planned: [
          "Resep (BOM): satu produk terdiri dari beberapa bahan baku dan takarannya",
          "HPP, margin, dan batas biaya iklan per penjualan dihitung otomatis",
          "HPP ikut berubah saat harga bahan baku berubah",
        ],
      },
      {
        title: "Bahan Baku",
        url: "/dashboard/inventory/materials",
        icon: Wheat,
        description: "Daftar bahan baku, satuan, harga beli, dan batas stok minimum.",
        planned: ["Harga rata-rata diperbarui dari setiap pembelian", "Titik pemesanan ulang (reorder point)"],
      },
      {
        title: "Stok & Mutasi",
        url: "/dashboard/inventory/stock",
        icon: ClipboardList,
        description: "Pergerakan stok produk jadi dan bahan baku.",
        planned: [
          "Mutasi masuk, keluar, produksi, dan penyesuaian (stock opname)",
          "Proyeksi hari sampai stok habis",
          "Notifikasi stok menipis",
        ],
      },
      {
        title: "Produksi",
        url: "/dashboard/inventory/production",
        icon: Factory,
        description: "Catat batch produksi; bahan baku berkurang sesuai resep.",
        planned: ["Produksi batch mengurangi bahan dan menambah produk jadi sekaligus"],
      },
      {
        title: "Pembelian (PO)",
        url: "/dashboard/inventory/purchase-orders",
        icon: ShoppingCart,
        description: "Pesanan pembelian bahan baku ke supplier.",
        planned: [
          "Draf PO dari agen saat stok tidak cukup untuk rencana penjualan",
          "Kirim PO ke supplier lewat WhatsApp setelah disetujui",
        ],
      },
    ],
  },
  {
    title: "Pemasaran & Iklan",
    icon: Megaphone,
    items: [
      {
        title: "Kampanye",
        url: "/dashboard/marketing/campaigns",
        icon: Target,
        description: "Kampanye Meta & Google Ads yang dibuat agen atau Anda.",
        planned: [
          "Draf kampanye selalu dibuat berstatus PAUSED",
          "Aktifkan, jeda, atau ubah budget lewat Kotak Persetujuan",
          "Tombol darurat untuk menjeda semua iklan",
        ],
      },
      {
        title: "Materi Iklan",
        url: "/dashboard/marketing/creatives",
        icon: Images,
        description: "Poster dan caption iklan yang dibuat AI dari foto produk.",
        planned: ["Generator poster 10 gaya dengan hapus background otomatis", "Variasi caption untuk uji A/B"],
      },
      {
        title: "Performa Iklan",
        url: "/dashboard/marketing/performance",
        icon: ChartLine,
        description: "Biaya, klik, penjualan, dan ROAS per kampanye.",
        planned: [
          "Sinkron insight harian dari Meta/Google Ads",
          "Agen mengusulkan jeda bila ROAS turun atau stok menipis",
        ],
      },
      {
        title: "Integrasi Iklan",
        url: "/dashboard/integrations",
        icon: Plug,
        description: "Hubungkan akun Meta Ads dan Google Ads.",
        planned: [
          "Hubungkan lewat login Meta/Google, atau pakai akun sandbox untuk demo",
          "Pilih akun iklan dan Halaman Facebook yang dipakai agen",
          "Status koneksi dan tombol hubungkan ulang bila token kedaluwarsa",
        ],
      },
    ],
  },
  {
    title: "Perencana Usaha",
    icon: Calculator,
    items: [
      {
        title: "Simulasi Laba",
        url: "/dashboard/planner",
        icon: ChartColumn,
        description: "Hitung kebutuhan bahan, biaya, laba, dan titik impas dari target penjualan.",
        planned: [
          "Skenario konservatif, moderat, dan agresif dari satu tujuan",
          "What-if: ubah harga jual, harga bahan, atau budget iklan",
        ],
      },
      {
        title: "Rencana Tersimpan",
        url: "/dashboard/planner/plans",
        icon: BookOpen,
        description: "Rencana bulanan yang menjadi acuan kerja agen.",
        planned: ["Bandingkan rencana dengan realisasi penjualan dan biaya"],
      },
    ],
  },
];

export const NAV_SECONDARY: NavPage[] = [
  {
    title: "Log Audit",
    url: "/dashboard/audit",
    icon: ScrollText,
    description: "Semua aksi agen dan keputusan persetujuan, lengkap dengan waktu dan pelaku.",
    planned: ["Filter per jenis aksi, pengguna, dan tanggal"],
  },
  {
    title: "Pengaturan & Guardrail",
    url: "/dashboard/settings",
    icon: Settings2,
    description: "Profil usaha dan batas kerja agen.",
    planned: [
      "Plafon budget iklan harian dan bulanan",
      "Produk yang boleh diiklankan dan minimal hari stok",
      "Aksi berisiko rendah yang boleh disetujui otomatis",
    ],
  },
];

export const QUICK_ACTION = { title: "Buat Tujuan Baru", url: "/dashboard/agent", icon: BadgeCheck };

const ALL_PAGES: { page: NavPage; section?: string }[] = [
  ...NAV_OVERVIEW.map((page) => ({ page })),
  ...NAV_SECTIONS.flatMap((section) => section.items.map((page) => ({ page, section: section.title }))),
  ...NAV_SECONDARY.map((page) => ({ page })),
];

/** Exact match first, then the longest page URL that prefixes the path. */
export function findNavPage(pathname: string) {
  const exact = ALL_PAGES.find(({ page }) => page.url === pathname);
  if (exact) return exact;
  return ALL_PAGES.filter(({ page }) => page.url !== "/dashboard" && pathname.startsWith(`${page.url}/`)).sort(
    (a, b) => b.page.url.length - a.page.url.length,
  )[0];
}

export function getNavPage(url: string): NavPage {
  const found = ALL_PAGES.find(({ page }) => page.url === url);
  if (!found) throw new Error(`No nav entry for ${url}`);
  return found.page;
}
