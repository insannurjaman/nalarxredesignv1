// The same bilingual definition drives the selector, example and demo dialog.
export const agents = [
  {
    name: ["Sales", "Penjualan"],
    question: ["Who should we call first?", "Siapa yang perlu dihubungi dulu?"],
    job: [
      "Prioritize leads using open quotes and recent conversations.",
      "Urutkan prospek berdasarkan masa berlaku penawaran dan percakapan terbaru.",
    ],
    reply: [
      "Call PT Sinar Abadi first. They asked about delivery yesterday and their quote expires tomorrow.",
      "Hubungi PT Sinar Abadi dulu. Kemarin mereka menanyakan pengiriman, sementara penawarannya berakhir besok.",
    ],
    action: ["Review WhatsApp draft", "Tinjau draf WhatsApp"],
    result: [
      "We can deliver on Thursday. Shall we reserve your order before the quote expires?",
      "Kami bisa mengirim pada hari Kamis. Apakah Bapak atau Ibu ingin kami siapkan pesanannya sebelum penawaran berakhir?",
    ],
    source: "HubSpot · WhatsApp",
  },
  {
    name: ["Pricing", "Harga"],
    question: [
      "Can we offer this discount?",
      "Bolehkah kita memberi diskon ini?",
    ],
    job: [
      "Check proposed prices against margin targets and discount limits.",
      "Periksa harga penawaran berdasarkan target margin dan batas diskon.",
    ],
    reply: [
      "The requested 12% discount exceeds your team’s 10% limit. I’ve prepared two options.",
      "Diskon 12% yang diminta melebihi batas tim sebesar 10%. Saya siapkan dua opsi.",
    ],
    action: ["Compare options", "Bandingkan opsi"],
    result: [
      "Offer 10% now or request the sales director’s approval for 12%.",
      "Tawarkan 10% sekarang atau minta persetujuan direktur penjualan untuk diskon 12%.",
    ],
    source: "SAP · HubSpot",
  },
  {
    name: ["Marketing", "Pemasaran"],
    question: [
      "Which ads bring in orders?",
      "Iklan mana yang menghasilkan pesanan?",
    ],
    job: [
      "Match campaign spend to completed orders and compare acquisition costs.",
      "Cocokkan biaya kampanye dengan pesanan selesai dan bandingkan biaya per pesanan.",
    ],
    reply: [
      "Campaign A generated 84 orders this week. Each order cost Rp8,000 less than campaign B.",
      "Kampanye A menghasilkan 84 pesanan minggu ini. Biaya per pesanan lebih rendah Rp8.000 dibanding kampanye B.",
    ],
    action: ["Compare campaigns", "Bandingkan kampanye"],
    result: [
      "A cost Rp24,000 per order. B cost Rp32,000. Test a small shift in budget before scaling up.",
      "Biaya per pesanan A Rp24.000 dan B Rp32.000. Coba alihkan sebagian kecil anggaran sebelum menambah belanja iklan.",
    ],
    source: "Meta Ads · Tokopedia",
  },
  {
    name: ["Collections", "Penagihan"],
    question: [
      "Which payment is most overdue?",
      "Tagihan mana yang paling lama tertunggak?",
    ],
    job: [
      "Track overdue invoices and draft reminders for your review.",
      "Pantau tagihan yang jatuh tempo dan siapkan pesan pengingat untuk ditinjau.",
    ],
    reply: [
      "PT Mitra Jaya owes Rp67 million. Invoice 4812 is 47 days overdue. I’ve drafted a reminder.",
      "Tagihan 4812 milik PT Mitra Jaya senilai Rp67 juta sudah terlambat 47 hari. Draf pengingat siap ditinjau.",
    ],
    action: ["Review reminder", "Tinjau pengingat"],
    result: [
      "Could you confirm the payment date for invoice 4812? Please send the receipt if you’ve already paid.",
      "Mohon konfirmasi tanggal pembayaran tagihan 4812. Jika sudah dibayar, mohon kirim bukti transfernya.",
    ],
    source: "Accurate · WhatsApp",
  },
  {
    name: ["Accounting", "Akuntansi"],
    question: [
      "Do the deposits match our books?",
      "Apakah setoran sesuai pembukuan?",
    ],
    job: [
      "Reconcile bank deposits with invoices and flag unexplained differences.",
      "Cocokkan setoran bank dengan tagihan dan tandai selisih yang perlu diperiksa.",
    ],
    reply: [
      "I matched 28 of 30 deposits. Two transfers totaling Rp9 million have no invoice number.",
      "Sebanyak 28 dari 30 setoran sudah cocok. Dua transfer senilai total Rp9 juta belum memiliki nomor tagihan.",
    ],
    action: ["Review deposits", "Periksa setoran"],
    result: [
      "Rp4 million on Monday and Rp5 million on Tuesday. Confirm the senders before posting either entry.",
      "Rp4 juta pada Senin dan Rp5 juta pada Selasa. Konfirmasi pengirim sebelum membukukan kedua setoran.",
    ],
    source: "Accurate · Google Sheets",
  },
  {
    name: ["Delivery", "Pengiriman"],
    question: [
      "Which delivery could arrive late?",
      "Pengiriman mana yang berisiko terlambat?",
    ],
    job: [
      "Compare dispatch times and routes with promised delivery windows.",
      "Bandingkan waktu keberangkatan dan rute dengan jadwal yang dijanjikan.",
    ],
    reply: [
      "Route B-07 left 40 minutes late. The Bandung store closes its receiving desk at 3 pm.",
      "Truk rute B-07 berangkat terlambat 40 menit. Toko di Bandung hanya menerima barang sampai pukul 15.00.",
    ],
    action: ["Review route", "Tinjau rute"],
    result: [
      "Visit Bandung before Cimahi. Estimated arrival is 2.40 pm, subject to dispatcher confirmation.",
      "Dahulukan Bandung sebelum Cimahi. Estimasi tiba pukul 14.40, menunggu konfirmasi koordinator.",
    ],
    source: "Odoo · WhatsApp",
  },
  {
    name: ["Field team", "Lapangan"],
    question: [
      "Which stores still need a visit?",
      "Toko mana yang belum dikunjungi?",
    ],
    job: [
      "Compare scheduled visits with field reports and flag missing check-ins.",
      "Cocokkan jadwal kunjungan dengan laporan tim lapangan.",
    ],
    reply: [
      "Ten of twelve visits are logged. I’m missing updates from two stores in Depok.",
      "Sepuluh dari dua belas kunjungan sudah tercatat. Laporan dari dua toko di Depok belum masuk.",
    ],
    action: ["Review check-in request", "Tinjau pesan ke tim"],
    result: [
      "Please confirm today’s visits to Margonda and Beji. Were any items out of stock?",
      "Mohon konfirmasi kunjungan ke Margonda dan Beji hari ini. Adakah produk yang stoknya habis?",
    ],
    source: "Google Sheets · WhatsApp",
  },
  {
    name: ["Reporting", "Pelaporan"],
    question: [
      "Why did revenue fall this week?",
      "Mengapa omzet minggu ini turun?",
    ],
    job: [
      "Consolidate sales reports and explain changes by region.",
      "Gabungkan laporan penjualan dan telusuri perubahan per wilayah.",
    ],
    reply: [
      "Revenue fell Rp80 million. West Java accounted for Rp60 million of the decline.",
      "Omzet turun Rp80 juta. Sebesar Rp60 juta dari penurunan itu berasal dari Jawa Barat.",
    ],
    action: ["See breakdown", "Lihat rincian"],
    result: [
      "Bekasi fell Rp45 million and Bandung fell Rp15 million. The remaining regions fell Rp20 million combined.",
      "Bekasi turun Rp45 juta, Bandung Rp15 juta, dan seluruh wilayah lainnya turun total Rp20 juta.",
    ],
    source: "SAP · Google Sheets",
  },
  {
    name: ["Inventory", "Persediaan"],
    question: [
      "Where could we run out of stock?",
      "Gudang mana yang berisiko kehabisan stok?",
    ],
    job: [
      "Check demand against warehouse stock and prepare transfers.",
      "Bandingkan permintaan dengan persediaan dan siapkan transfer antargudang.",
    ],
    reply: [
      "Bekasi has four days of stock left. I’ve drafted a transfer of 120 units from Surabaya.",
      "Stok Bekasi tersisa empat hari. Saya siapkan draf transfer 120 unit dari Surabaya.",
    ],
    action: ["Review transfer", "Tinjau transfer"],
    result: [
      "SKU-A14 · Surabaya to Bekasi. The warehouse manager must approve before dispatch.",
      "SKU-A14 dari Surabaya ke Bekasi. Pengiriman menunggu persetujuan kepala gudang.",
    ],
    source: "SAP · Odoo",
  },
  {
    name: ["Procurement", "Pengadaan"],
    question: [
      "Which supplier can deliver on time?",
      "Pemasok mana yang bisa mengirim tepat waktu?",
    ],
    job: [
      "Compare quotes, lead times and purchase terms before drafting an order.",
      "Bandingkan harga, waktu pengiriman, dan syarat pembelian sebelum menyusun pesanan.",
    ],
    reply: [
      "Both quotes meet the price target. Only supplier A can deliver to Bandung before Friday.",
      "Kedua penawaran sesuai anggaran. Hanya pemasok A yang bisa mengirim ke Bandung sebelum Jumat.",
    ],
    action: ["Compare quotes", "Bandingkan penawaran"],
    result: [
      "Supplier A can deliver Thursday. Supplier B offers a 2% discount but delivers next Monday.",
      "Pemasok A bisa mengirim Kamis. Pemasok B memberi diskon 2%, tetapi baru bisa mengirim Senin depan.",
    ],
    source: "Gmail · SAP",
  },
  {
    name: ["Payroll", "Penggajian"],
    question: ["Is payroll ready to close?", "Apakah gaji siap diproses?"],
    job: [
      "Verify attendance, overtime claims and supervisor approvals.",
      "Periksa kehadiran, pengajuan lembur, dan persetujuan atasan.",
    ],
    reply: [
      "Three overtime entries in Semarang still need approval. I’ve grouped them by shift.",
      "Tiga pengajuan lembur di Semarang masih menunggu persetujuan. Saya kelompokkan berdasarkan sif.",
    ],
    action: ["Check exceptions", "Periksa pengajuan"],
    result: [
      "Two night shifts and one morning shift. Ask the supervisor to verify the hours before payroll closes.",
      "Dua sif malam dan satu sif pagi. Minta atasan memeriksa jumlah jam sebelum periode penggajian ditutup.",
    ],
    source: "Mekari Talenta · Google Sheets",
  },
  {
    name: ["Recruiting", "Rekrutmen"],
    question: [
      "When can we interview the candidates?",
      "Kapan kita bisa mewawancarai kandidat?",
    ],
    job: [
      "Check interviewer availability and draft invitations for candidates.",
      "Periksa jadwal pewawancara dan siapkan undangan bagi kandidat.",
    ],
    reply: [
      "Both interviewers are available on Thursday. I found three slots for the operations interviews.",
      "Kedua pewawancara tersedia hari Kamis. Ada tiga pilihan waktu untuk wawancara tim operasional.",
    ],
    action: ["Review schedule", "Tinjau jadwal"],
    result: [
      "Thursday at 9 am, 11 am or 2 pm WIB. Draft invitations are ready for your review.",
      "Kamis pukul 09.00, 11.00, atau 14.00 WIB. Draf undangan siap ditinjau.",
    ],
    source: "Google Calendar · Gmail",
  },
] as const;
