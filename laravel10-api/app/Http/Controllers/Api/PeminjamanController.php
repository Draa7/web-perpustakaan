<?php

namespace App\Http\Controllers\Api;

use App\Models\Peminjaman;
use App\Models\Buku;
use App\Models\Siswa;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Schema;
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\PeminjamanExport;
use Barryvdh\DomPDF\Facade\Pdf;
use App\Http\Controllers\Controller;
use App\Http\Resources\PeminjamanResource;

class PeminjamanController extends Controller
{
    /* ============================================================
     |  UTIL: auto-link siswa untuk user login (atasi NIS NOT NULL)
     |============================================================*/
    private function generateNis($user): string
{
    return 'AUTO-' . str_pad((string)$user->id, 6, '0', STR_PAD_LEFT);
}

    private function getOrCreateSiswaFromUser($user): ?\App\Models\Siswa
    {
    if (!$user) return null;

    // sudah terhubung?
    if ($user->siswa) return $user->siswa;

    // hanya untuk role siswa kita auto-link/buat
    if (($user->role ?? 'siswa') !== 'siswa') return null;

    // kalau tabel siswas PUNYA kolom email, coba cocokkan by email
    if (Schema::hasColumn('siswas','email') && !empty($user->email)) {
        $byEmail = \App\Models\Siswa::where('email', $user->email)->first();
        if ($byEmail) {
            $byEmail->user_id = $user->id;
            $byEmail->save();
            return $byEmail->fresh();
        }
    }

    // buat siswa minimal + nilai default aman untuk kolom NOT NULL
    $payload = [
        'user_id' => $user->id,
        'name'    => $user->name ?? 'Siswa',
    ];

    // isi kolom yang ADA saja, agar aman dengan berbagai skema
    if (Schema::hasColumn('siswas','email'))         $payload['email'] = $user->email ?? null;
    if (Schema::hasColumn('siswas','nis'))           $payload['nis'] = $this->generateNis($user);
    if (Schema::hasColumn('siswas','kelas'))         $payload['kelas'] = '-';
    if (Schema::hasColumn('siswas','no_hp'))         $payload['no_hp'] = '-';
    if (Schema::hasColumn('siswas','tempat_lahir'))  $payload['tempat_lahir'] = '-';
    if (Schema::hasColumn('siswas','tanggal_lahir')) $payload['tanggal_lahir'] = now()->toDateString();
    if (Schema::hasColumn('siswas','alamat'))        $payload['alamat'] = '-';

    return \App\Models\Siswa::create($payload);
    }

    /* ============================================================
     |  EXPORT
     |============================================================*/
    public function exportExcel(Request $request)
    {
        $from   = $request->query('from');
        $to     = $request->query('to');
        $status = $request->query('status');

        try {
            $fileName = 'laporan_peminjaman_' . now()->format('Ymd_His') . '.xlsx';
            return Excel::download(new PeminjamanExport($from, $to, $status), $fileName);
        } catch (\Throwable $e) {
            Log::error('Export Excel error: '.$e->getMessage(), ['trace' => $e->getTraceAsString()]);
            return response()->json([
                'message' => 'Export gagal',
                'error'   => $e->getMessage(),
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    public function exportPdf(Request $request)
    {
        $from   = $request->query('from');
        $to     = $request->query('to');
        $status = $request->query('status');

        $q = Peminjaman::with(['buku', 'siswa'])->orderByDesc('tanggal_peminjaman');
        if ($from)   $q->whereDate('tanggal_peminjaman', '>=', $from);
        if ($to)     $q->whereDate('tanggal_peminjaman', '<=', $to);
        if ($status) $q->where('status', $status);

        $data = $q->get();

        $pdf = Pdf::loadView('reports.peminjamans', [
            'data'   => $data,
            'from'   => $from,
            'to'     => $to,
            'status' => $status,
        ])->setPaper('a4', 'portrait');

        $fileName = 'laporan_peminjaman_' . now()->format('Ymd_His') . '.pdf';
        return $pdf->download($fileName);
    }

    /* ============================================================
     |  LIST + DETAIL
     |============================================================*/
    public function index(Request $request)
    {
        $status = $request->query('status');
        $from   = $request->query('from');
        $to     = $request->query('to');

        $q = Peminjaman::with(['buku','siswa'])->orderByDesc('id');
        if ($status) $q->where('status', $status);
        if ($from)   $q->whereDate('tanggal_peminjaman', '>=', $from);
        if ($to)     $q->whereDate('tanggal_peminjaman', '<=', $to);

        return new PeminjamanResource(true, 'List Data Peminjaman', $q->paginate(10));
    }

    public function show($id)
    {
        $peminjaman = Peminjaman::with(['buku','siswa'])->findOrFail($id);
        return new PeminjamanResource(true, 'Detail Data Peminjaman!', $peminjaman);
    }

    /* ============================================================
     |  SISWA AJUKAN (REQUEST) → status: pending
     |============================================================*/
    public function store(Request $request)
    {
        $request->validate([
            'buku_id' => ['required','exists:bukus,id'],
            'qty'     => ['nullable','integer','min:1'],
        ]);

        $user  = $request->user();
        $siswa = $this->getOrCreateSiswaFromUser($user);
        if (!$siswa) {
            return response()->json(['message' => 'Akun ini belum terhubung ke data siswa'], 422);
        }

        $qty = (int) ($request->qty ?? 1);

        // (opsional) cegah duplikasi pending/approved untuk buku yg sama
        $exists = Peminjaman::where('siswa_id', $siswa->id)
            ->where('buku_id', $request->buku_id)
            ->whereIn('status', ['pending','approved'])
            ->exists();
        if ($exists) {
            return response()->json(['message' => 'Kamu sudah punya peminjaman aktif/pending untuk buku ini'], 422);
        }

        $pinjam = Peminjaman::create([
            'buku_id'            => $request->buku_id,
            'siswa_id'           => $siswa->id,
            'qty'                => $qty,
            'tanggal_peminjaman' => now(),   // waktu pengajuan
            'status'             => 'pending',
        ]);

        return new PeminjamanResource(true, 'Pengajuan dibuat (pending)', $pinjam);
    }

    /* ============================================================
     |  UPDATE & DELETE (dipertahankan untuk kompatibilitas)
     |============================================================*/
    public function update(Request $request, $id)
    {
        $peminjaman = Peminjaman::findOrFail($id);

        $validator = Validator::make($request->all(), [
            'buku_id'  => ['required','exists:bukus,id'],
            'siswa_id' => ['required','exists:siswas,id'],
            'tanggal_peminjaman'   => ['required','date'],
            'tanggal_pengembalian' => ['nullable','date'],
            'status'   => ['required','in:pending,approved,rejected,returned,terlambat,dipinjam,dikembalikan'],
        ]);
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        if ($request->hasFile('image')) {
            $image = $request->file('image');
            $image->storeAs('public/peminjamans', $image->hashName());
            if ($peminjaman->image) {
                Storage::delete('public/peminjamans/'.basename($peminjaman->image));
            }
            $peminjaman->image = $image->hashName();
        }

        $peminjaman->update([
            'buku_id'               => $request->buku_id,
            'siswa_id'              => $request->siswa_id,
            'tanggal_peminjaman'    => $request->tanggal_peminjaman,
            'tanggal_pengembalian'  => $request->tanggal_pengembalian,
            'status'                => $request->status,
        ]);

        return new PeminjamanResource(true, 'Data peminjaman Berhasil Diubah!', $peminjaman);
    }

    public function destroy($id)
    {
        $peminjaman = Peminjaman::findOrFail($id);
        if ($peminjaman->image) {
            Storage::delete('public/peminjamans/'.basename($peminjaman->image));
        }
        $peminjaman->delete();
        return new PeminjamanResource(true, 'Data Peminjaman Berhasil Dihapus!', null);
    }

    /* ============================================================
     |  ADMIN FLOW: approve / reject / return
     |============================================================*/
    public function approve(Request $request, $id)
    {
        $lamaHari = (int) ($request->input('lama_hari', 14));
        if ($lamaHari < 7) $lamaHari = 7;

        return DB::transaction(function () use ($id, $lamaHari) {
            $p = Peminjaman::lockForUpdate()->findOrFail($id);
            if ($p->status !== 'pending') {
                return response()->json(['message' => 'Hanya status pending yang bisa di-approve'], 422);
            }

            $buku = Buku::lockForUpdate()->findOrFail($p->buku_id);
            $qty  = (int) ($p->qty ?? 1);

            if ($buku->stok < $qty) {
                return response()->json(['message' => 'Stok tidak cukup'], 422);
            }

            $buku->stok -= $qty;
            $buku->save();

            $p->status               = 'approved';
            $p->tanggal_pengembalian = now()->addDays($lamaHari); // due date
            $p->save();

            return new PeminjamanResource(true, 'Peminjaman disetujui', $p);
        });
    }

    public function reject(Request $request, $id)
    {
    $p = Peminjaman::findOrFail($id);
    if ($p->status !== 'pending') {
        return response()->json(['message' => 'Hanya status pending yang bisa ditolak'], 422);
    }

    // SEBELUM (salah)
    // if (schema()->hasColumn('peminjamans','catatan_admin') && $request->filled('catatan_admin')) {

    // SESUDAH (benar)
    if (Schema::hasColumn('peminjamans','catatan_admin') && $request->filled('catatan_admin')) {
        $p->catatan_admin = $request->input('catatan_admin');
    }

    $p->status = 'rejected';
    $p->save();

    return new PeminjamanResource(true, 'Pengajuan ditolak', $p);
    }

    public function markReturned($id)
    {
    return DB::transaction(function () use ($id) {
        $p = Peminjaman::lockForUpdate()->findOrFail($id);
        if ($p->status !== 'approved') {
            return response()->json(['message' => 'Hanya status approved yang bisa ditandai kembali'], 422);
        }

        $buku = Buku::lockForUpdate()->findOrFail($p->buku_id);
        $qty  = (int) ($p->qty ?? 1);
        $buku->stok += $qty;
        $buku->save();

        $p->status = 'returned';

        // SEBELUM
        // if (schema()->hasColumn('peminjamans','tanggal_kembali')) { ... }

        // SESUDAH
        if (Schema::hasColumn('peminjamans','tanggal_kembali')) {
            $p->tanggal_kembali = now();
        }

        $p->save();

        return new PeminjamanResource(true, 'Buku dikembalikan', $p);
    });
    }


    /* ============================================================
     |  SISWA: lihat milik sendiri
     |============================================================*/
    public function mine(Request $request)
    {
        $user  = $request->user();
        $siswa = $this->getOrCreateSiswaFromUser($user);
        if (!$siswa) {
            return response()->json(['message' => 'Akun ini belum terhubung ke data siswa'], 422);
        }

        $q = Peminjaman::with('buku')
            ->where('siswa_id', $siswa->id)
            ->orderByDesc('id');

        if ($request->filled('buku_id')) $q->where('buku_id', $request->buku_id);

        return new PeminjamanResource(true, 'Daftar peminjaman', $q->get());
    }
}

/* helper kecil untuk cek schema kolom opsional (tanpa import Schema di atas) */
