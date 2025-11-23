<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Peminjaman extends Model
{
    use HasFactory;

    protected $table = 'peminjamans';

     protected $fillable = [
        'buku_id','siswa_id','qty',
        'tanggal_peminjaman','tanggal_pengembalian',
        'tanggal_mulai','tanggal_jatuh_tempo','tanggal_kembali',
        'status','catatan_admin'
    ];

    public const STATUS_PENDING  = 'pending';
    public const STATUS_APPROVED = 'approved';
    public const STATUS_REJECTED = 'rejected';
    public const STATUS_RETURNED = 'returned';
    public const STATUS_TERLAMBAT= 'terlambat';

    public function buku(): BelongsTo
    {
        return $this->belongsTo(Buku::class);
    }
    public function siswa(): BelongsTo
    {
        return $this->belongsTo(Siswa::class);
    }
    public function kategori(): BelongsTo
    {
        return $this->belongsTo(Kategori::class);
    }
}
