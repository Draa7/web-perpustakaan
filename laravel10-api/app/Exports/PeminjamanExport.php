<?php

namespace App\Exports;

use App\Models\Peminjaman;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Events\AfterSheet;

// tambahkan dua use ini untuk fitur tabel
use PhpOffice\PhpSpreadsheet\Worksheet\Table;
use PhpOffice\PhpSpreadsheet\Worksheet\Table\TableStyle;

class PeminjamanExport implements FromCollection, WithHeadings, WithMapping, ShouldAutoSize, WithEvents
{
    protected $from;
    protected $to;
    protected $status;

    public function __construct($from = null, $to = null, $status = null)
    {
        $this->from   = $from;
        $this->to     = $to;
        $this->status = $status;
    }

    public function collection()
    {
        $query = Peminjaman::with(['buku', 'siswa'])->orderByDesc('tanggal_peminjaman');

        if ($this->from) {
            $query->whereDate('tanggal_peminjaman', '>=', $this->from);
        }
        if ($this->to) {
            $query->whereDate('tanggal_peminjaman', '<=', $this->to);
        }
        if ($this->status) {
            $query->where('status', $this->status);
        }

        return $query->get();
    }

    public function headings(): array
    {
        return [
            'Buku',
            'Siswa',
            'Tanggal Peminjaman',
            'Tanggal Pengembalian',
            'Status',
        ];
    }

    public function map($item): array
    {
        return [
            optional($item->buku)->judul ?? '-',
            optional($item->siswa)->name ?? '-',
            $item->tanggal_peminjaman,
            $item->tanggal_pengembalian,
            $item->status,
        ];
    }

    // 👉 Tambahkan method ini di bawah
    public function registerEvents(): array
    {
    return [
        AfterSheet::class => function (AfterSheet $event) {
            $sheet = $event->sheet->getDelegate();

            // Baris terakhir (termasuk header). Minimal 1 biar range valid.
            $lastRow = max(1, $sheet->getHighestRow());

            // Kita punya 5 kolom (A..E) sesuai headings()
            $range = 'A1:E' . $lastRow;

            // Buat Table (ListObject)
            $table = new Table($range);
            $table->setName('TabelPeminjaman');
            $table->setShowTotalsRow(false);

            // ✅ NEW: pakai objek TableStyle, bukan string
            $style = new TableStyle();
            $style->setTheme(TableStyle::TABLE_STYLE_MEDIUM9); // ganti ke MEDIUM2/LIGHT11/DARK1 jika mau
            $style->setShowRowStripes(true);
            $style->setShowColumnStripes(false);
            $table->setStyle($style);

            $sheet->addTable($table);

            // Opsional: freeze header + bold header
            $sheet->freezePane('A2');
            $sheet->getStyle('A1:E1')->getFont()->setBold(true);

            // Opsional: set autofilter (Table sudah punya, ini jaga-jaga)
            $sheet->setAutoFilter($range);
        },
    ];
    }
}
