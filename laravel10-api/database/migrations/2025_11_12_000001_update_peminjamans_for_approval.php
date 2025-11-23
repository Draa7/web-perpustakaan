<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('peminjamans', function (Blueprint $table) {
            // 1) Tambah kolom YANG BELUM ADA (jangan gunakan ->after() ke kolom yang mungkin tidak ada)
            if (!Schema::hasColumn('peminjamans', 'qty')) {
                $table->unsignedInteger('qty')->default(1);
            }

            if (!Schema::hasColumn('peminjamans', 'tanggal_pengembalian')) {
                // kolom ini dipakai sebagai due date; boleh nullable saat PENDING
                $table->date('tanggal_pengembalian')->nullable();
            } else {
                // kalau sudah ada tapi NOT NULL, jadikan nullable
                // butuh doctrine/dbal utk change()
                try {
                    $table->date('tanggal_pengembalian')->nullable()->change();
                } catch (\Throwable $e) {
                    // abaikan jika dbal belum terpasang—bisa dijalankan ulang setelah require dbal
                }
            }

            if (!Schema::hasColumn('peminjamans', 'tanggal_mulai')) {
                $table->date('tanggal_mulai')->nullable();
            }
            if (!Schema::hasColumn('peminjamans', 'tanggal_jatuh_tempo')) {
                $table->date('tanggal_jatuh_tempo')->nullable();
            }
            if (!Schema::hasColumn('peminjamans', 'tanggal_kembali')) {
                $table->date('tanggal_kembali')->nullable();
            }
            if (!Schema::hasColumn('peminjamans', 'catatan_admin')) {
                $table->text('catatan_admin')->nullable();
            }

            // 2) Pastikan kolom status ada & default 'pending'
            if (!Schema::hasColumn('peminjamans', 'status')) {
                $table->string('status')->default('pending');
            }
        });

        // 3) (Opsional) Kalau kolom status sekarang ENUM dan ingin ubah default ke 'pending'
        //    Amanin dengan try-catch; skip kalau bukan MySQL/ENUM
        try {
            DB::statement("ALTER TABLE peminjamans MODIFY COLUMN status ENUM('pending','approved','rejected','returned','terlambat') NOT NULL DEFAULT 'pending'");
        } catch (\Throwable $e) {
            // abaikan bila bukan enum / bukan MySQL
        }
    }

    public function down(): void
    {
        // rollback ringan — tidak menghapus kolom agar tidak kehilangan data
    }
};
