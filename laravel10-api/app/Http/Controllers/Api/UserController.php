<?php

namespace App\Http\Controllers\Api;
use App\Http\Resources\UserResource;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Buku;
use App\Models\Peminjaman;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class UserController extends Controller
{
    public function index()
    {
        //get all posts
        $users = User::latest()->paginate(5);

        //return collection of posts as a resource
        return new UserResource(true, 'List Data users', $users);
    }

     public function dashboardSummary()
    {
        $totalSiswa = User::where('role', 'siswa')->count();
        $totalBuku = Buku::count();
        $totalPeminjaman = Peminjaman::count();
        return response()->json([
            'total_siswa' => $totalSiswa,
            'total_buku' => $totalBuku,
            'total_peminjaman' => $totalPeminjaman,
        ]);
    }

     /**
     * Riwayat peminjaman user login (siswa)
     */
    public function myLoansSummary(Request $request)
{
    try {
        $user = $request->user();

        // Ambil riwayat peminjaman berdasarkan siswa_id
        $loans = Peminjaman::with('buku')
            ->where('siswa_id', $user->id)
            ->orderBy('tanggal_peminjaman', 'desc')
            ->get();

        return response()->json([
            'data' => $loans,
        ]);
    } catch (\Exception $e) {
        return response()->json([
            'error' => true,
            'message' => $e->getMessage(),
        ], 500);
    }
}



    public function store(Request $request)
    {
        //define validation rules
        $validator = Validator::make($request->all(), [
            'name'     => 'required',
            'email'     => 'required',
            'password'   => 'required',
            'password_confirmation' => 'required|same:password',
            'role' =>'required',
        ]);


        if ($validator->fails()){
            return response()->json([
                'success' => false,
                'message' => 'Ada Kesalahan',
                'data' => $validator->errors()
            ]);
        }


        $input = $request->all();
        $input['password'] = Hash::make($input['password']);
        $user = User::create($input);


        $success['token'] = $user->createToken('auth_token')->plainTextToken;
        $success['name'] = $user->name;


        return response()->json([
            'success' => true,
            'message' => 'Sukses Ditambahkan',
            'data' => $success
        ]);


        //return response
        return new UserResource(true, 'Data User Berhasil Ditambahkan!', $users);
    }


    public function show(User $user)
    {
        //return single post as a resource
        return new UserResource(true, 'Data User Ditemukan!', $user);
    }




    public function update(Request $request, User $user)
    {
        $validator = Validator::make($request->all(), [
            'name'     => 'required',
            'email'     => 'required|email',
            'password'   => 'nullable|min:6',
            'password_confirmation' => 'nullable|same:password',
            'role'=> 'required',
        ]);




        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Ada Kesalahan',
                'data' => $validator->errors()
            ]);
        }




        $input = $request->all();
        if ($request->has('password') && !empty($request->password)) {
            $input['password'] = Hash::make($input['password']);
        } else {
            unset($input['password']);
        }
        $user->update($input);
        $success['name'] = $user->name;
        $success['email'] = $user->email;
       
        return response()->json([
            'success' => true,
            'message' => 'Data User Berhasil Diubah!',
            'data' => $success
        ]);
    }




    public function destroy(User $user)
    {
        $user->delete();


        return response()->json([
            'success' => true,
            'message' => 'Data User Berhasil dihapus',
            'data' => null
        ]);
    }

    public function profile(Request $request)
    {
    $user = $request->user();

    if ($user->role === 'siswa') {
        $user->siswa = $user->siswa; // relasi
    }

    return response()->json([
        'status' => 'success',
        'data' => $user
    ]);
    }


    public function updateProfile(Request $request)
    {
    $user = $request->user();

    $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email',
        'nis' => 'nullable|string|max:50',
        'kelas' => 'nullable|string|max:50',
        'no_hp' => 'nullable|string|max:20',
        'tempat_lahir' => 'nullable|string|max:20',
        'tanggal_lahir' => 'nullable|string|max:20',
        'alamat' => 'nullable|string',
    ]);

    // update user table
    $user->update([
        'name' => $request->name,
        'email' => $request->email
    ]);

    // jika siswa, update data di tabel siswas
    if ($user->role === 'siswa') {
        $user->siswa()->update([
            'nis' => $request->nis,
            'kelas' => $request->kelas,
            'no_hp' => $request->no_hp,
            'tempat_lahir' => $request->tempat_lahir,
            'tanggal_lahir' => $request->tanggal_lahir,
            'alamat' => $request->alamat,
        ]);
    }

    return response()->json([
        'status' => 'success',
        'message' => 'Profil berhasil diperbarui!'
    ]);
    }


   public function updatePassword(Request $request)
    {
    $request->validate([
        'old_password' => 'required',
        'password' => 'required|min:6|confirmed'
    ]);

    $user = $request->user();

    if (!Hash::check($request->old_password, $user->password)) {
        return response()->json([
            'status' => 'error',
            'message' => 'Password lama salah'
        ], 400);
    }

    $user->update([
        'password' => Hash::make($request->password)
    ]);

    return response()->json([
        'status' => 'success',
        'message' => 'Password berhasil diperbarui'
    ]);
    }

}
