<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Buku extends Model
{
    use HasFactory;

    /**
     * fillable
     *
     * @var array
     */
    protected $fillable = [
        'image',
        'judul',
        'kode',
        'pengarang',
        'penerbit',
        'isbn',
        'kategori_id',
        'stok',
    ];

    /**
     * image
     *
     * @return Attribute
     */
    protected function image(): Attribute
    {
        return Attribute::make(
            get: fn ($image) => url('/storage/bukus/' . $image),
        );
    }
    public function kategori(): BelongsTo
    {
        return $this->belongsTo(Kategori::class);
    }

     public function peminjamans(): HasMany
    {
        return $this->hasMany(Peminjaman::class);
    }
}