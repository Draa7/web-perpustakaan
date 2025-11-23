<?php

namespace App\Http\Controllers\Api;

//import Model "Post"
use App\Models\Siswa;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth; // Tambah import ini
//import Resource "PostResource"

use App\Http\Resources\SiswaResource;
//import Facade "Storage"
use Illuminate\Support\Facades\Storage;

//import Facade "Validator"
use Illuminate\Support\Facades\Validator;

class SiswaController extends Controller
{
    /**
     * index
     *
     * @return void
     */
    public function index()
    {
        //get all posts
        $siswas = Siswa::latest()->paginate(5);

        //return collection of posts as a resource
        return new SiswaResource(true, 'List Data Siswas', $siswas);
    }

    /**
     * store
     *
     * @param  mixed $request
     * @return void
     */
    public function store(Request $request)
    {
        //define validation rules
        $validator = Validator::make($request->all(), [
            'user_id'     => 'required',
            'name'     => 'required',
            'nis'   => 'required',
            'kelas'   => 'required',
            'no_hp' => 'required',
            'email' => 'required',
            'tempat_lahir' => 'required',
            'tanggal_lahir' => 'required',
            'alamat' => 'required',
        ]);

        //check if validation fails
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        //upload image
        

        //create post
        $siswa = Siswa::create([
            'user_id'     => $request->user_id,
            'name'     => $request->name,
            'nis'   => $request->nis,
            'kelas'   => $request->kelas,
            'no_hp' => $request->no_hp,
            'email' => $request->email,
            'tempat_lahir' => $request->tempat_lahir,
            'tanggal_lahir' => $request->tanggal_lahir,
            'alamat' => $request->alamat,
        ]);

        //return response
        return new SiswaResource(true, 'Data Siswa Berhasil Ditambahkan!', $siswa);
    }

    /**
     * show
     *
     * @param  mixed $post
     * @return void
     */
    public function show($id)
    {
        //find post by ID
        $siswa = Siswa::find($id);

        //return single post as a resource
        return new SiswaResource(true, 'Detail Data Siswa!', $siswa);
    }

    /**
     * update
     *
     * @param  mixed $request
     * @param  mixed $post
     * @return void
     */
    public function update(Request $request, $id)
    {
        //define validation rules
        $validator = Validator::make($request->all(), [
            'name'     => 'required',
            'nis'   => 'required',
            'kelas'   => 'required',
            'no_hp' => 'required',
            'email' => 'required',
            'tempat_lahir' => 'required',
            'tanggal_lahir' => 'required',
            'alamat' => 'required',
        ]);

        //check if validation fails
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        //find post by ID
        $siswa = Siswa::find($id);

        //check if image is not empty
        if ($request->hasFile('image')) {

            //upload image
            $image = $request->file('image');
            $image->storeAs('public/siswas', $image->hashName());

            //delete old image
            Storage::delete('public/siswas/'.basename($siswa->image));

            //update post with new image
            $siswa->update([
                'image'     => $image->hashName(),
                'name'     => $request->name,
                'nis'   => $request->nis,
                'kelas' => $request->kelas,
                'no_hp' => $request->no_hp,
                'email' => $request->email,
                'tempat_lahir' => $request->tempat_lahir,
                'tanggal_lahir' => $request->tanggal_lahir,
                'alamat' => $request->alamat,
            ]);

        } else {

            //update post without image
            $siswa->update([
                'name'     => $request->name,
                'nis'   => $request->nis,
                'kelas' => $request->kelas,
                'no_hp' => $request->no_hp,
                'email' => $request->email,
                'tempat_lahir' => $request->tempat_lahir,
                'tanggal_lahir' => $request->tanggal_lahir,
                'alamat' => $request->alamat
            ]);
        }

        //return response
        return new SiswaResource(true, 'Data Siswa Berhasil Diubah!', $siswa);
    }

    /**
     * destroy
     *
     * @param  mixed $post
     * @return void
     */
    public function destroy($id)
    {

        //find post by ID
        $siswa = Siswa::find($id);

        //delete image
        Storage::delete('public/siswas/'.basename($siswa->image));

        //delete post
        $siswa->delete();

        //return response
        return new SiswaResource(true, 'Data Siswa Berhasil Dihapus!', null);
    }

        /**
     * profile - Lihat profil siswa yang sedang login
     */
    
    public function getByEmail($email)
    {
        $siswa = Siswa::where('email', $email)->first();

        if (!$siswa) {
            return response()->json(['message' => 'Siswa tidak ditemukan'], 404);
        }

        return response()->json($siswa);
    }
}