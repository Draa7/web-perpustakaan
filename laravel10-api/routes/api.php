<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\Api\{
    BukuController, SiswaController, PeminjamanController,
    UserController, KategoriController
};

// Public routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);

// Routes dengan autentikasi Sanctum
Route::middleware('auth:sanctum')->group(function () {
    
    Route::get('/me',      [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Akses buku untuk semua role yang sudah login
    Route::get('/bukus',        [BukuController::class, 'index']);
    Route::get('/bukus/{buku}', [BukuController::class, 'show']);

    Route::get('/profile', [UserController::class, 'profile']);
    Route::post('/profile/update', [UserController::class, 'updateProfile']);
    Route::post('/profile/password', [UserController::class, 'updatePassword']);


    // Routes khusus ADMIN
    Route::middleware('role:admin')->group(function () {
        // CRUD Buku
        Route::post('/bukus',         [BukuController::class, 'store']);
        Route::put('/bukus/{buku}',   [BukuController::class, 'update']);
        Route::delete('/bukus/{buku}',[BukuController::class, 'destroy']);

        // CRUD Siswa, User, Kategori
        Route::apiResource('/siswas',    SiswaController::class);
        Route::apiResource('/users',     UserController::class);
        Route::apiResource('/kategoris', KategoriController::class);

        // Manajemen peminjaman oleh Admin
        Route::get('/peminjamans',                    [PeminjamanController::class, 'index']);
        Route::delete('/peminjamans/{id}',            [PeminjamanController::class, 'destroy']);
        Route::patch('/peminjamans/{id}/approve',    [PeminjamanController::class, 'approve'])->middleware('role:admin');
        Route::patch('/peminjamans/{id}/reject',     [PeminjamanController::class, 'reject'])->middleware('role:admin');
        Route::patch('/peminjamans/{id}/return',     [PeminjamanController::class, 'markReturned'])->middleware('role:admin');
        Route::get('/peminjamans/export/excel',       [PeminjamanController::class, 'exportExcel']);
        Route::get('/peminjamans/export/pdf',         [PeminjamanController::class, 'exportPdf']);

        // Dashboard summary khusus admin
        Route::get('/dashboard/summary', [UserController::class,'dashboardSummary']);
    });

    // Routes khusus SISWA
    Route::middleware('role:siswa')->group(function () {
        // Ajukan peminjaman
        Route::post('/peminjamans', [PeminjamanController::class, 'store']);
         // Profil siswa: lihat dan update profil sendiri
        
    });

    

    // Route yang dapat diakses oleh siapapun yang sudah login:
    // Riwayat peminjaman milik sendiri (umumnya siswa)
    Route::get('/peminjamans/mine', [PeminjamanController::class, 'mine']);
    // Dashboard riwayat peminjaman milik user (siswa)
    Route::get('/dashboard/me',     [UserController::class,'myLoansSummary']);
});
