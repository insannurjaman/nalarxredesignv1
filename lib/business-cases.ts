export const businessCases = [
  {
    id: "sales",
    portrait: 0,
    department: ["Sales", "Penjualan"],
    title: ["Follow up on the right deals", "Dahulukan prospek prioritas"],
    source: ["Odoo · Sales pipeline", "Odoo · Daftar prospek"],
    record: ["PT Mitra Jaya · Quote Q-204", "PT Mitra Jaya · Penawaran Q-204"],
    signal: ["No reply for 3 days", "3 hari tanpa balasan"],
    draft: [
      "Ask whether the buyer is ready to confirm quantities for quote Q-204.",
      "Tanyakan apakah pembeli siap mengonfirmasi jumlah pesanan untuk penawaran Q-204.",
    ],
    reviewer: ["Sales lead", "Kepala penjualan"],
    decision: [
      "Decides which prospect to follow up with.",
      "Menentukan prospek yang perlu ditindaklanjuti.",
    ],
    measure: [
      "Time from quote to follow-up",
      "Waktu dari penawaran hingga tindak lanjut",
    ],
    trial: [
      "Compare how long a quote waits for follow-up before and during the pilot.",
      "Bandingkan waktu tunggu tindak lanjut penawaran sebelum dan selama pilot.",
    ],
    inputs: [
      "Quotes and sales conversations",
      "Penawaran dan percakapan penjualan",
    ],
  },
  {
    id: "finance",
    portrait: 3,
    department: ["Finance", "Keuangan"],
    title: [
      "Catch overdue invoices earlier",
      "Temukan tagihan lewat jatuh tempo lebih awal",
    ],
    source: ["Accurate · Receivables ledger", "Accurate · Buku piutang"],
    record: ["PT Sinar · Invoice INV-148", "PT Sinar · Tagihan INV-148"],
    signal: ["5 days overdue", "Lewat jatuh tempo 5 hari"],
    draft: [
      "Prepare a reminder for invoice INV-148 and ask for the planned payment date.",
      "Siapkan pengingat tagihan INV-148 dan tanyakan rencana tanggal pembayaran.",
    ],
    reviewer: ["Finance lead", "Kepala keuangan"],
    decision: [
      "Reviews the reminder before sending.",
      "Memeriksa pengingat sebelum dikirim.",
    ],
    measure: [
      "Time from due date to first reminder",
      "Waktu dari jatuh tempo hingga pengingat pertama",
    ],
    trial: [
      "Compare how soon the first reminder goes out after a due date.",
      "Bandingkan seberapa cepat pengingat pertama dikirim setelah jatuh tempo.",
    ],
    inputs: ["Receivables ledger and invoices", "Buku piutang dan tagihan"],
  },
  {
    id: "operations",
    portrait: 8,
    department: ["Operations", "Operasional"],
    title: [
      "Spot stockout risks sooner",
      "Deteksi risiko kehabisan stok lebih awal",
    ],
    source: ["SAP · Inventory record", "SAP · Catatan persediaan"],
    record: ["Bekasi warehouse · SKU-A14", "Gudang Bekasi · SKU-A14"],
    signal: ["4 days of stock left", "Stok tersisa 4 hari"],
    draft: [
      "Propose moving 120 units from Surabaya to Bekasi to extend stock cover.",
      "Usulkan transfer 120 unit dari Surabaya ke Bekasi untuk menambah cakupan stok.",
    ],
    reviewer: ["Warehouse manager", "Kepala gudang"],
    decision: [
      "Approves the draft transfer before it goes ahead.",
      "Menyetujui draf sebelum transfer berjalan.",
    ],
    measure: [
      "Days of stock at each warehouse",
      "Jumlah hari stok tersedia di tiap gudang",
    ],
    trial: [
      "Compare when stock risks are flagged against the team's current checks.",
      "Bandingkan kapan risiko stok terdeteksi dengan pemeriksaan tim saat ini.",
    ],
    inputs: [
      "Warehouse stock and daily usage",
      "Stok gudang dan pemakaian harian",
    ],
  },
] as const;

export type BusinessCase = (typeof businessCases)[number];
