export type StepImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type HowItWorksStep = {
  label: string;
  title: string;
  body: string;
  agentNote: string;
  image: StepImage;
};

export const HOW_IT_WORKS_DIR = "/illustrations/landing/how-it-works";
export const INTEGRATIONS_DIR = "/illustrations/landing/integrations";

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    label: "Catat",
    title: "Foto nota, pembukuan beres",
    body: "Kirim foto nota belanja bahan baku atau ketik seperti biasa. Agen mengubahnya jadi transaksi, menambah stok, dan memperbarui harga rata-rata bahan. Tanpa perlu paham debit-kredit.",
    agentNote: "Draf transaksi dibuat dari foto nota",
    image: {
      src: `${HOW_IT_WORKS_DIR}/01-catat-nota.jpeg`,
      alt: "Foto nota belanja bahan baku UMKM",
      width: 1000,
      height: 1028,
    },
  },
  {
    label: "Hitung",
    title: "HPP dan margin dihitung dari resep",
    body: "Setiap produk punya resep bahan baku. Saat harga gula atau susu naik, HPP, margin, dan batas biaya iklan per penjualan langsung ikut berubah.",
    agentNote: "HPP Rp9.200 · margin 54%",
    image: {
      src: `${HOW_IT_WORKS_DIR}/02-hitung-bahan-baku.jpg`,
      alt: "Bahan baku produk: susu, kopi, gula aren, dan botol kemasan",
      width: 2310,
      height: 1410,
    },
  },
  {
    label: "Pasarkan",
    title: "Iklan Instagram disiapkan dari data Anda",
    body: "Agen memilih produk yang layak diiklankan, menghitung budget yang aman, lalu menyiapkan materi iklan dan draf kampanye di Meta atau Google Ads.",
    agentNote: "Draf kampanye · status PAUSED",
    image: {
      src: `${HOW_IT_WORKS_DIR}/03-pasarkan-iklan-instagram.png`,
      alt: "Contoh iklan Instagram bersponsor untuk produk UMKM",
      width: 1170,
      height: 2532,
    },
  },
  {
    label: "Pantau",
    title: "Performa dipantau, biaya tercatat otomatis",
    body: "Biaya iklan harian langsung masuk pembukuan. Kalau stok menipis atau iklan tidak untung, agen mengusulkan jeda atau restock dan menunggu keputusan Anda.",
    agentNote: "Stok tinggal 3 hari · usul jeda iklan",
    image: {
      src: `${HOW_IT_WORKS_DIR}/04-pantau-performa-iklan.png`,
      alt: "Dasbor performa kampanye iklan: biaya, klik, dan penjualan",
      width: 1301,
      height: 746,
    },
  },
];

export type Integration = {
  name: string;
  logo: string;
  soon?: boolean;
};

export const INTEGRATIONS: Integration[] = [
  { name: "Meta Ads", logo: `${INTEGRATIONS_DIR}/meta.svg` },
  { name: "Google Ads", logo: `${INTEGRATIONS_DIR}/google-ads.svg` },
  { name: "Instagram", logo: `${INTEGRATIONS_DIR}/instagram.svg` },
  { name: "Facebook", logo: `${INTEGRATIONS_DIR}/facebook.svg` },
  { name: "WhatsApp", logo: `${INTEGRATIONS_DIR}/whatsapp.svg` },
  { name: "Gemini", logo: `${INTEGRATIONS_DIR}/gemini.svg` },
  { name: "Shopee", logo: `${INTEGRATIONS_DIR}/shopee.svg`, soon: true },
  { name: "Tokopedia", logo: `${INTEGRATIONS_DIR}/tokopedia.svg`, soon: true },
  { name: "TikTok Shop", logo: `${INTEGRATIONS_DIR}/tiktok-shop.svg`, soon: true },
];
