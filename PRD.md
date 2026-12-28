# PRD — Marketify

> **Agen AI operasional untuk UMKM produsen: mencatat, menghitung, lalu menjual — dan selalu minta izin sebelum memakai uang Anda.**

| | |
|---|---|
| Kompetisi | Tech League 2026 — Software Development, GDGoC IPB |
| Tema | *Agentic Era: Human-AI Collaboration in the Digital Economy* |
| Deadline karya | **6 Januari 2027, 23.59 WIB** (kode, fitur inti, dan arsitektur dikunci setelah ini) |
| Status dokumen | Draf v2 — 28 Desember 2026 |

---

## 1. Ringkasan

Marketify menggabungkan tiga hal yang selama ini dikerjakan UMKM di tiga tempat terpisah (buku/Excel, catatan stok, dan Ads Manager) ke **satu sumber data**. Di atasnya, sebuah **agen AI** menerima tujuan bisnis tingkat tinggi dari pemilik usaha, memecahnya menjadi langkah kerja, memanggil *tools* (database internal, kalkulator HPP, API iklan), lalu **berhenti di gerbang persetujuan** setiap kali akan mengeluarkan uang, mengubah data keuangan, atau memicu aksi ke pihak luar.

Pembeda utamanya bukan jumlah fitur, tapi **loop tertutup**:

```
Stok & HPP  ──►  Agen menghitung produk mana yang layak diiklankan & berapa budget aman
    ▲                                   │
    │                                   ▼
Pembukuan  ◄──  biaya iklan & penjualan   Draf kampanye  ──►  [Pemilik menyetujui]  ──►  Iklan tayang
otomatis        tercatat otomatis                                                        │
    ▲                                                                                    ▼
    └──────────────  Agen memantau: stok menipis / ROAS turun  ──►  usul jeda / restock (minta izin lagi)
```

Mekari Jurnal tidak tahu iklan Anda. Ads Manager tidak tahu stok dan margin Anda. Marketify tahu keduanya — sehingga **agen tidak akan mengiklankan produk yang stoknya habis atau yang rugi per unit**.

## 2. Masalah & pengguna utama

### 2.1 Satu pelanggan utama (wajib tajam — dinilai di rubrik 20%)

**"Bu Rina" — pemilik UMKM produsen makanan/minuman rumahan.**

- Usaha mikro–kecil, 1–5 orang, produksi sendiri dari bahan baku (mis. kopi susu literan, frozen food, kue kering).
- Jualan lewat Instagram, WhatsApp, dan 1 marketplace. Sesekali boost post / Meta Ads tanpa tahu untung-ruginya.
- Pembukuan di buku tulis atau Excel, sering tertinggal. Tidak tahu HPP per produk secara pasti.
- Waktu habis untuk operasional; tidak punya staf admin/keuangan/marketing.

> Mengapa produsen F&B? Karena di segmen ini **bahan baku → HPP → harga jual → iklan** saling terkait erat, sehingga nilai "satu data + satu agen" paling terasa. Reseller murni dan jasa adalah *roadmap*, bukan MVP.

### 2.2 Masalah yang diselesaikan

1. **Tidak tahu untung sebenarnya.** HPP tidak dihitung, biaya iklan dan bahan baku tidak dikaitkan dengan penjualan.
2. **Iklan "bakar uang".** Budget iklan ditentukan feeling; iklan tetap jalan saat stok habis atau untuk produk bermargin tipis.
3. **Stok bahan baku telat dibeli** → produksi terhenti, atau berlebih → modal mengendap.
4. **Tool yang ada terpisah dan terlalu kompleks** untuk usaha mikro (software akuntansi, inventori, dan ads manager masing-masing butuh keahlian sendiri).

### 2.3 Bukti pendukung (TODO tim — wajib sebelum proposal)

- [ ] Data makro dengan sitasi IEEE: jumlah & kontribusi UMKM (Kemenkop UKM / BPS), tingkat literasi keuangan & digital UMKM (OJK, survei terkait), adopsi iklan digital oleh UMKM. **Verifikasi setiap angka dari sumber primer.**
- [ ] **Validasi lapangan 3–5 UMKM nyata** (wawancara 15 menit): bagaimana mereka mencatat keuangan, menentukan harga, dan beriklan. Kutip temuan (anonim) di proposal. Ini yang membedakan kita dari tim lain yang hanya mengutip statistik.
- [ ] Satu angka "rasa sakit" yang konkret, mis. *"4 dari 5 responden tidak tahu HPP produk terlarisnya"* — dari wawancara sendiri.

### 2.4 Batasan ruang lingkup

- Pengguna: 1 pemilik usaha (+ opsional 1 staf). Bukan multi-cabang.
- Akuntansi: pencatatan kas sederhana berbasis jurnal otomatis, laporan laba-rugi & arus kas. **Bukan** pengganti akuntan/pajak.
- Iklan: Meta Ads dan Google Ads melalui akun sandbox/test (lihat §7). Tidak ada pengelolaan pembayaran iklan di dalam aplikasi.
- Payroll dan sinkronisasi marketplace multi-channel **di luar MVP** (lihat §9).

## 3. Posisi terhadap solusi eksisting

| | Excel / buku | Mekari Jurnal | Desty | Meta/Google Ads Manager | **Marketify** |
|---|---|---|---|---|---|
| Pembukuan & laba-rugi | Manual | ✅ Lengkap | ➖ | ❌ | ✅ Sederhana, otomatis dari transaksi |
| Stok, bahan baku, HPP/resep | Manual | ➖ Modul terpisah | ✅ Stok | ❌ | ✅ HPP dari resep (BOM) |
| Iklan digital | ❌ | ❌ | ➖ | ✅ Kompleks | ✅ Dibuat agen dari data stok & margin |
| Keputusan lintas data (stok × margin × iklan) | ❌ | ❌ | ❌ | ❌ | ✅ **Inti produk** |
| Agen yang mengeksekusi aksi + gerbang persetujuan | ❌ | ❌ | ❌ | ➖ Otomasi rule-based | ✅ |
| Cocok untuk usaha mikro tanpa staf | ➖ | ➖ | ➖ | ❌ | ✅ Bahasa Indonesia, alur berbasis tujuan |

> Catatan: isi tabel ini dari pengecekan langsung produk-produk tersebut dan tulis sumbernya. Jangan menyebut kekurangan kompetitor yang tidak bisa dibuktikan.

## 4. Prinsip desain kolaborasi manusia–AI

1. **Manusia menentukan tujuan, agen menyusun rencana.** Input utama adalah tujuan ("naikkan penjualan 30% bulan ini, budget iklan maks Rp1,5 juta"), bukan perintah teknis.
2. **Agen bekerja terlihat.** Setiap *run* punya timeline langkah: rencana → *tool call* (nama tool, input, output) → hasil. Tidak ada aksi tersembunyi.
3. **Uang, data keuangan, dan aksi eksternal = wajib izin.** Ditegakkan oleh kode di server (*policy engine*), **bukan** oleh *prompt*.
4. **Semua aksi bisa dijelaskan & ditelusuri.** Setiap kartu persetujuan menampilkan *alasan*, *dampak angka*, dan *alternatif*. Semua keputusan masuk *audit log*.
5. **Batas keras (*guardrail*) di luar model.** Plafon budget harian/bulanan, daftar produk yang boleh diiklankan, dan *kill switch* "hentikan semua iklan".

## 5. Fitur utama (MVP)

Proposal meminta 3–5 fitur utama. Kita pakai **4 fitur + 1 lapisan agen** yang menyatukannya.

### F1. Master Data Produk, Bahan Baku & Resep (HPP otomatis)

*Terinspirasi Desty (master data) — fokus produsen.*

- CRUD produk jadi, bahan baku (satuan, harga beli terakhir, supplier), dan **resep/BOM** (1 produk = n bahan × takaran).
- **HPP per unit dihitung otomatis** dari resep + biaya overhead per batch; berubah otomatis saat harga bahan baku berubah.
- Margin per produk & **"batas biaya iklan per penjualan" (max CPA)** = harga jual − HPP − target laba.
- Import cepat dari CSV/Excel.

*Peran agen:* membaca HPP & margin sebagai dasar keputusan iklan; mengusulkan penyesuaian harga jual bila margin < target (butuh izin).
*Kriteria diterima:* mengubah harga 1 bahan baku → HPP & margin semua produk terkait ter-update dalam satu aksi.

### F2. Stok & Pergerakan Persediaan

- Stok produk jadi dan bahan baku; mutasi masuk (pembelian), keluar (penjualan), produksi (konsumsi bahan baku sesuai resep → tambah produk jadi), dan penyesuaian (*stock opname*).
- **Proyeksi hari-sampai-habis** berdasarkan rata-rata penjualan 7/14 hari + rencana kampanye aktif.
- Titik pemesanan ulang (*reorder point*) & notifikasi stok menipis.

*Peran agen:* membuat **draf pesanan pembelian (PO)** bahan baku ketika proyeksi stok tidak cukup untuk kampanye; menjeda iklan produk yang stoknya hampir habis (keduanya butuh izin).
*Kriteria diterima:* mencatat 1 produksi batch mengurangi stok bahan baku sesuai resep secara atomik.

### F3. Pembukuan Otomatis & Laporan Keuangan

*Terinspirasi Mekari Jurnal — disederhanakan untuk usaha mikro.*

- Catat penjualan, pembelian, dan pengeluaran (termasuk biaya iklan) → **jurnal dibuat otomatis** di belakang layar (pengguna tidak perlu paham debit/kredit).
- Kategori pengeluaran & anggaran (*budget*) bulanan per kategori, dengan peringatan bila mendekati batas.
- Laporan: **Laba-Rugi**, **Arus Kas**, ringkasan per produk (penjualan, HPP, biaya iklan teratribusi, laba bersih).
- Input cepat dari foto nota (OCR via model multimodal) → **draf** transaksi.

*Peran agen:* mengubah foto nota/teks bebas ("beli gula 10 kg 150rb") menjadi draf transaksi; mencatat biaya iklan harian dari API iklan; merangkum laporan bulanan. **Posting ke buku = izin**, kecuali dari sumber terverifikasi (sinkron API iklan) yang bisa diatur auto.
*Kriteria diterima:* setiap transaksi menghasilkan jurnal seimbang; laporan laba-rugi bisa direkonsiliasi dengan daftar transaksi.

### F4. Perencana Usaha (*Business Planner*) & Simulasi Laba

- Pilih produk & target jumlah produksi/penjualan → hitung **kebutuhan bahan baku, biaya total, kekurangan stok, dan estimasi laba-rugi**.
- Skenario *what-if*: ubah harga jual, harga bahan, atau budget iklan → lihat dampak ke laba & titik impas (BEP).
- Simpan rencana sebagai "Rencana Bulan Ini" yang menjadi acuan agen.

*Peran agen:* menyusun 2–3 skenario rencana dari satu tujuan (konservatif / moderat / agresif) beserta asumsi yang terlihat; pengguna memilih.
*Kriteria diterima:* angka simulasi dapat ditelusuri ke rumus dan data master (tidak ada angka "dari AI" tanpa sumber).

### F5. Agen Pertumbuhan & Kampanye Iklan — *lapisan agen yang menyatukan F1–F4*

Ini **fitur pahlawan** untuk demo dan untuk rubrik 25% (preliminary) / 30% (final).

**Input:** tujuan tingkat tinggi dari pemilik.
**Output:** rencana kerja, draf kampanye iklan siap tayang, draf PO bahan baku, dan entri anggaran — semuanya menunggu persetujuan.

Alur contoh (*happy path* yang direkam di video):

1. Pemilik menulis: *"Bulan ini saya mau jual 300 botol Kopi Susu Literan. Budget iklan maksimal Rp1,5 juta."*
2. Agen **merencanakan** sub-tugas dan menampilkannya.
3. Agen **memanggil tools**:
   - `get_product_metrics` → harga, HPP, margin, max CPA
   - `get_sales_history` → rata-rata penjualan organik
   - `simulate_production_plan` → butuh 45 L susu, stok tinggal 20 L → **kurang**
   - `compute_ad_budget` → budget aman per hari & estimasi hasil berdasarkan max CPA
   - `generate_ad_creative` → 3 variasi caption + gambar (dari foto produk)
   - `create_campaign_draft` → kampanye dibuat di Meta/Google dengan status **PAUSED**
   - `create_purchase_order_draft` → PO susu 30 L ke supplier
4. Agen berhenti di **Kotak Persetujuan**: 2 kartu — *Tayangkan kampanye Rp50rb/hari selama 30 hari* dan *Kirim PO susu Rp540rb*. Setiap kartu: alasan, angka, risiko, tombol **Setujui / Ubah / Tolak**.
5. Pemilik mengubah budget jadi Rp40rb/hari lalu menyetujui → agen **mengeksekusi** (`activate_campaign`, `submit_purchase_order`) dan mencatat ke anggaran.
6. **Monitoring** (job terjadwal harian): agen menarik performa (`get_campaign_insights`), mencatat biaya iklan ke pembukuan, dan jika ROAS < ambang atau stok < 3 hari → mengirim **usulan** jeda/ubah budget ke Kotak Persetujuan.

Komponen UI F5:
- **Halaman Tujuan (Goal)** — input bahasa alami + template tujuan umum.
- **Timeline Run Agen** — setiap langkah dan *tool call* terlihat (penting untuk video: "tool calling terlihat").
- **Kotak Persetujuan (Approval Inbox)** — antrean aksi berisiko + riwayat keputusan.
- **Pengaturan Guardrail** — plafon budget, produk yang boleh diiklankan, auto-approve untuk aksi berisiko rendah, *kill switch*.

## 6. Desain agen

### 6.1 Arsitektur

```
[Next.js UI]──►[API / Server Actions]──►[Agent Orchestrator]──►[LLM: Gemini (function calling)]
                       │                       │
                       │                       ├──►[Tool Registry] ──► DB (Postgres) / kalkulator HPP / Ads API / storage
                       │                       │
                       │                       └──►[Policy Engine] ── aksi berisiko? ──► simpan sebagai PendingAction
                       │                                                                │
                       └──────────────◄── pemilik Setujui/Ubah/Tolak ◄──────────────────┘
                                                                   └──► eksekusi tool + AuditLog
[Scheduler / Cron] ──► run monitoring harian ──► Orchestrator (alur yang sama)
```

- **Orchestrator** menjalankan loop: *plan → pilih tool → eksekusi → observasi → lanjut / selesai / minta izin*. Dibatasi maks N langkah per run dan *timeout*.
- **Tool Registry**: setiap tool punya skema input (Zod/JSON Schema), deskripsi, **tingkat risiko**, dan fungsi eksekusi. Model hanya bisa memanggil tool yang terdaftar.
- **Policy Engine** (kode deterministik) memutuskan apakah tool call dieksekusi langsung atau dijadikan `PendingAction`. Model **tidak** bisa melewati ini.
- **State** run, langkah, dan pending action disimpan di DB → run bisa dilanjutkan setelah persetujuan (*resumable*), dan bisa diputar ulang di UI.

### 6.2 Daftar tools & tingkat risiko

| Tool | Fungsi | Risiko | Perlakuan |
|---|---|---|---|
| `get_product_metrics` | Harga, HPP, margin, max CPA | R0 baca | Otomatis |
| `get_inventory_status` | Stok, proyeksi hari-sampai-habis | R0 baca | Otomatis |
| `get_sales_history` | Ringkasan penjualan per periode | R0 baca | Otomatis |
| `get_financial_summary` | Laba-rugi, arus kas, sisa anggaran | R0 baca | Otomatis |
| `simulate_production_plan` | Kebutuhan bahan & estimasi laba | R0 hitung | Otomatis |
| `compute_ad_budget` | Budget aman dari margin & plafon | R0 hitung | Otomatis |
| `generate_ad_creative` | Caption & gambar iklan | R1 draf | Otomatis (bisa diedit) |
| `create_transaction_draft` | Draf transaksi dari nota/teks | R1 draf | Otomatis sebagai draf |
| `create_campaign_draft` | Kampanye di Ads API status PAUSED | R1 draf eksternal tanpa biaya | Otomatis |
| `create_purchase_order_draft` | Draf PO bahan baku | R1 draf | Otomatis |
| `post_transaction` | Posting transaksi ke buku | R2 data keuangan | **Izin** (bisa auto untuk sumber API) |
| `activate_campaign` / `update_campaign_budget` | Mengeluarkan uang iklan | R3 uang + eksternal | **Selalu izin** + cek plafon |
| `pause_campaign` | Menghentikan biaya | R2 | Izin (bisa auto bila stok = 0) |
| `submit_purchase_order` | Kirim PO ke supplier (WA/email) | R3 uang + eksternal | **Selalu izin** |
| `update_product_price` | Ubah harga jual | R2 data master | **Izin** |

### 6.3 Gerbang persetujuan (*human-in-the-loop*)

Setiap `PendingAction` menampilkan:
- **Apa** yang akan dilakukan (dalam bahasa awam) + *diff* sebelum/sesudah.
- **Mengapa** — ringkasan penalaran agen + data yang dipakai (tautan ke tool call sumbernya).
- **Dampak angka** — biaya, estimasi hasil, sisa anggaran setelah aksi.
- **Opsi**: Setujui · Ubah parameter (mis. budget) · Tolak dengan alasan (alasan dikirim balik ke agen agar rencana disesuaikan).
- Kedaluwarsa otomatis (mis. 24 jam) bila tidak direspons.

Aturan keras di server:
- Total budget aktif ≤ plafon bulanan yang diatur pemilik → bila dilanggar, aksi ditolak sebelum sampai ke kartu.
- Produk dengan margin ≤ 0 atau stok < X hari **tidak boleh** diiklankan.
- *Kill switch* menjeda semua kampanye dan membatalkan semua pending action R3.
- Idempotensi: setiap eksekusi memakai *idempotency key* agar persetujuan ganda tidak menggandakan aksi.

### 6.4 Penanganan kegagalan (dinilai: *error handling*)

- Tool error → dicatat di timeline, agen mencoba alternatif atau berhenti dengan pesan jelas; tidak pernah diam.
- Ads API gagal/timeout → *retry* dengan *backoff*, lalu fallback ke mode simulasi dengan label jelas.
- Output model tidak valid terhadap skema → ditolak & diminta ulang (maks 2 kali).
- Batas langkah per run & batas biaya token per hari.

### 6.5 Evaluasi agen (nilai tambah teknis)

Siapkan **10–20 skenario uji** (tujuan + data seed + hasil yang diharapkan, mis. "agen harus menolak mengiklankan produk rugi"). Jalankan otomatis dan laporkan **tingkat keberhasilan** di proposal & pitch deck. Sangat sedikit tim yang melakukan ini.

## 7. Integrasi eksternal & realisme

| Layanan | Pemakaian | Catatan kelayakan |
|---|---|---|
| **Gemini API** (Google AI Studio / Vertex AI) | Penalaran, function calling, OCR nota, caption iklan | Sesuai ekosistem Google (penyelenggara GDG). Pilih model yang mendukung function calling. |
| Pembuat gambar (mis. Imagen/Gemini image) | Variasi visual iklan dari foto produk | Opsional; bisa diganti template + foto asli. |
| **Google Ads API** | Buat kampanye, ambil insight | Developer token baru hanya bisa ke **akun test** — cukup untuk demo. Ajukan sekarang, bisa makan waktu. |
| **Meta Marketing API** | Buat kampanye/ad set/ad, ambil insight | Pakai app mode development + ad account sendiri/sandbox; kampanye selalu dibuat **PAUSED**. |
| WhatsApp (link `wa.me` / Cloud API) | Kirim PO ke supplier, notifikasi | MVP cukup `wa.me` dengan pesan terisi; Cloud API = roadmap. |

**Pola adapter wajib:** `AdsProvider` dengan implementasi `MetaAdsProvider`, `GoogleAdsProvider`, dan `SimulatedAdsProvider`. Mode simulasi dipakai di akun demo juri agar *smoke test* tidak bergantung pada kredensial pihak ketiga — **dinyatakan jujur** di README dan proposal.

## 8. Model data ringkas

`Business` · `User` · `Product` · `RawMaterial` · `Recipe(product, material, qty)` · `Supplier` · `StockMovement(type: purchase|sale|production|adjustment)` · `ProductionBatch` · `Transaction` · `JournalEntry` / `JournalLine` · `Account` (bagan akun sederhana) · `Budget(category, period, limit)` · `Plan` · `Campaign(provider, external_id, status, daily_budget)` · `CampaignMetric(date, spend, clicks, conversions)` · `AgentRun` · `AgentStep(tool, input, output, status)` · `PendingAction(risk, payload, status, decided_by, decided_at)` · `AuditLog` · `GuardrailSetting`

Gambarkan sebagai ERD di lampiran proposal.

## 9. Lingkup MVP vs roadmap

Sisa waktu ±9 hari. **Lebih baik 1 alur agen yang sempurna daripada 10 modul setengah jadi.**

| Prioritas | Lingkup |
|---|---|
| **P0 — wajib sebelum 6 Jan** | Auth + akun demo · F1 produk/bahan/resep/HPP · F2 stok & produksi · F3 transaksi → jurnal → laporan laba-rugi · F5 alur tujuan → rencana → tool calls → Kotak Persetujuan → eksekusi (minimal Meta *atau* Google + mode simulasi) · Timeline run agen · Guardrail plafon budget · Data seed realistis (sintetis) · Deploy · README 9 bagian |
| **P1 — bila waktu cukup** | F4 simulasi *what-if* lengkap · OCR foto nota · Monitoring harian terjadwal · Provider iklan kedua · Evaluasi agen otomatis · PWA install/offline |
| **Roadmap (proposal §F)** | Payroll & karyawan · Sinkronisasi marketplace (Shopee/Tokopedia/TikTok Shop) · Pajak UMKM (PPh Final) · Multi-cabang · WhatsApp Cloud API · Rekomendasi harga dinamis |

## 10. Metrik keberhasilan

Untuk pengguna (diukur dengan skenario demo & uji pengguna kecil):
- Waktu mencatat transaksi harian: target < 2 menit (dibanding baseline wawancara).
- Waktu dari tujuan → kampanye siap tayang: target < 5 menit (vs. puluhan menit di Ads Manager).
- **0%** biaya iklan untuk produk ber-margin negatif atau stok habis (dijamin guardrail).
- % rekomendasi agen yang disetujui tanpa diubah (mengukur kualitas rencana).

Untuk sistem:
- Tingkat keberhasilan skenario evaluasi agen (§6.5).
- Latensi rata-rata run agen & jumlah tool call per tujuan.

## 11. Tech stack (usulan)

- **Frontend:** Next.js 16 (App Router) + React 19, Tailwind 4, shadcn/ui, TanStack Query/Table, Recharts — *sudah ada*.
- **Backend:** Route Handlers / Server Actions di Next.js yang sama (satu repo, satu deploy — hemat waktu).
- **Database:** PostgreSQL (Supabase/Neon) + ORM (Drizzle/Prisma).
- **Auth:** NextAuth (Google) — *sudah ada* + akun demo kredensial.
- **AI:** Gemini API dengan function calling (langsung via SDK resmi atau lewat Vercel AI SDK).
- **Penjadwal:** Vercel Cron / Cloud Scheduler untuk monitoring harian.
- **Deploy:** Vercel atau Cloud Run.

Cantumkan versi pasti setiap library & lisensinya (wajib di proposal dan pitch deck).

## 12. Rencana pengerjaan (28 Des – 6 Jan)

| Tanggal | Target |
|---|---|
| 28–29 Des | Kunci PRD & persona · skema DB · data seed · ajukan akses Google Ads/Meta · mulai wawancara UMKM |
| 30–31 Des | F1 + F2 (CRUD, resep, HPP, stok, produksi) · kerangka Orchestrator + Tool Registry + Policy Engine |
| 1–2 Jan | F3 (transaksi → jurnal → laba-rugi) · F5 alur end-to-end dengan `SimulatedAdsProvider` · Kotak Persetujuan · Timeline |
| 3 Jan | Integrasi Ads API nyata (PAUSED) · guardrail · error handling · **feature freeze P0** |
| 4 Jan | Bug bash, uji akun demo dari browser bersih, README, deploy final |
| 5 Jan | Rekam video (one-take) · proposal · poster 1080×1350 + QR · surat orisinalitas |
| 6 Jan | Cadangan waktu — **submit sebelum siang**, jangan mepet 23.59 |

Pembagian peran (sesuaikan dengan anggota): *Agent & backend lead* · *Data/domain (HPP, akuntansi) & DB* · *Frontend & UX* · *Dokumen, riset pengguna, video & poster*. **Semua anggota harus bisa menjelaskan loop agen dan kode inti** (25% nilai final adalah tanya-jawab & *code ownership*).

## 13. Skenario video demo (≤ 3 menit, satu take)

1. (0:00–0:20) Masalah dalam 1 kalimat + dashboard Bu Rina: laba bulan lalu, stok menipis, produk paling untung.
2. (0:20–0:45) Ubah harga bahan baku → HPP & margin otomatis berubah (bukti data terhubung).
3. (0:45–1:45) Tulis tujuan → agen menampilkan rencana → **timeline tool call terlihat** (stok kurang, budget aman dihitung, kreatif dibuat, kampanye PAUSED dibuat).
4. (1:45–2:20) **Kotak Persetujuan**: ubah budget, setujui kampanye; tolak satu aksi → agen menyesuaikan.
5. (2:20–2:45) Kampanye aktif di provider · biaya iklan masuk pembukuan · laporan laba-rugi ter-update.
6. (2:45–3:00) Guardrail: coba iklankan produk rugi → **diblokir sistem**. Tutup dengan tagline.

Live demo final memakai skenario yang sama, dengan data yang bisa di-*reset* satu klik dan video ini sebagai cadangan.

## 14. Checklist kepatuhan guidebook

- [ ] Agen melakukan tool calling nyata, dekomposisi tugas, dan punya gerbang persetujuan — terlihat di video.
- [ ] Aplikasi ter-deploy, bisa diakses tanpa hambatan + akun demo, aktif s.d. 19 Jan 2027.
- [ ] Repo publik, README berisi 9 bagian wajib (header, key features, tech stack, prerequisites, env vars, getting started, usage example, demo credentials, license & acknowledgments).
- [ ] Proposal ≤ 10 halaman isi, Times New Roman 12/14, spasi 1,5, margin 4-3-3-3, cover template resmi, IEEE, lampiran 3–6 screenshot.
- [ ] Video 90 detik–3 menit, ≥ 720p, satu take, versi sama dengan deploy.
- [ ] Poster 4:5, 1080×1350, ≤ 5 MB, QR ke preview tanpa login.
- [ ] Surat orisinalitas + deklarasi penggunaan AI (termasuk AI coding assistant).
- [ ] Deklarasi bagian yang dibuat sebelum periode lomba (landing page, auth, dashboard awal) vs. yang dibuat selama lomba (seluruh fitur agen).
- [ ] Semua data di demo **sintetis**; tidak ada data pribadi nyata.
- [ ] UI & dokumen berbahasa Indonesia (istilah asing dicetak miring di dokumen).
- [ ] Penamaan berkas: `SoftDev_NamaTim_NamaKetua_Proposal|Poster|Orisinalitas|PitchDeck`.

## 15. Risiko & mitigasi

| Risiko | Mitigasi |
|---|---|
| Scope terlalu luas untuk 9 hari | Patuh pada P0; payroll & marketplace hanya di roadmap |
| Akses Ads API tertunda / ditolak | `SimulatedAdsProvider` sejak hari pertama; ajukan akses hari ini |
| Agen tidak deterministik saat live demo | Data seed tetap, *temperature* rendah, prompt sistem teruji, skenario evaluasi, tombol reset data, video cadangan |
| Kuota/biaya API habis saat penjurian | Batas token harian, cache hasil, siapkan API key cadangan (diizinkan sebagai perawatan) |
| Juri menganggap "cuma chatbot" | Input berbasis tujuan + timeline tool call + kartu persetujuan; hindari UI chat sebagai tampilan utama |
| Angka keuangan salah | Perhitungan HPP/jurnal di kode deterministik, **bukan** oleh LLM; LLM hanya memanggil fungsi |

## 16. Pertanyaan terbuka

- Kategori produk persona final (kopi literan / frozen food / kue)? → menentukan data seed & visual demo.
- Provider iklan pertama: Meta (lebih relevan untuk UMKM IG/WA) atau Google (lebih sesuai ekosistem penyelenggara)?
- Monitoring harian masuk P0 atau P1?
- Nama tim & pembagian peran final.
