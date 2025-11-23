<?php
namespace App\Http\Controllers;


use App\Models\User;
use App\Models\Siswa;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;


class AuthController extends Controller
{
public function register(Request $request)
{
    $data = $request->validate([
        'name'     => ['required','string','max:255'],
        'email'    => ['required','email','max:255','unique:users,email'],
        'password' => ['required','string','min:8','confirmed'],
        'role'     => ['nullable','in:admin,siswa'], // default siswa
    ]);

    $role = $data['role'] ?? 'siswa';

    $user = \App\Models\User::create([
        'name'     => $data['name'],
        'email'    => $data['email'],
        'password' => \Illuminate\Support\Facades\Hash::make($data['password']),
        'role'     => $role,
    ]);

    // === AUTO-CREATE SISWA untuk user role siswa ===
    if ($role === 'siswa') {
        $payload = [
            'user_id' => $user->id,
            'name'    => $user->name,
        ];
        // isi kolom yang ADA saja
        if (\Illuminate\Support\Facades\Schema::hasColumn('siswas','email'))         $payload['email'] = $user->email;
        if (\Illuminate\Support\Facades\Schema::hasColumn('siswas','nis'))           $payload['nis'] = 'AUTO-' . str_pad((string)$user->id, 6, '0', STR_PAD_LEFT);
        if (\Illuminate\Support\Facades\Schema::hasColumn('siswas','kelas'))         $payload['kelas'] = '-';
        if (\Illuminate\Support\Facades\Schema::hasColumn('siswas','no_hp'))         $payload['no_hp'] = '-';
        if (\Illuminate\Support\Facades\Schema::hasColumn('siswas','tempat_lahir'))  $payload['tempat_lahir'] = '-';
        if (\Illuminate\Support\Facades\Schema::hasColumn('siswas','tanggal_lahir')) $payload['tanggal_lahir'] = now()->toDateString();
        if (\Illuminate\Support\Facades\Schema::hasColumn('siswas','alamat'))        $payload['alamat'] = '-';

        Siswa::create($payload);
    }

    $token = $user->createToken('web')->plainTextToken;

    return response()->json([
        'message'    => 'Registered',
        'user'       => $user->load('siswa'), // bawa relasi siswa ke frontend
        'token'      => $token,
        'token_type' => 'Bearer',
    ], 201);
}


public function login(Request $request)
{
$data = $request->validate([
'email' => ['required','email'],
'password' => ['required','string'],
]);


$user = User::where('email', $data['email'])->first();


if (! $user || ! Hash::check($data['password'], $user->password)) {
throw ValidationException::withMessages([
'email' => ['The provided credentials are incorrect.'],
]);
}


// optional: $user->tokens()->delete();
$token = $user->createToken('web')->plainTextToken;


return response()->json([
'message' => 'Logged in',
'user' => $user,
'token' => $token,
'token_type' => 'Bearer',
]);
}


public function me(Request $request)
{
    $user = $request->user();

    return response()->json([
        'id'    => $user->id,
        'name'  => $user->name,
        'email' => $user->email,
        'role'  => $user->role,
        'siswa' => $user->siswa ?? null, // kalau ingin membawa data siswa juga
    ]);
}


public function logout(Request $request)
{ $request->user()->currentAccessToken()->delete();
return response()->json(['message' => 'Logged out']); }
}

