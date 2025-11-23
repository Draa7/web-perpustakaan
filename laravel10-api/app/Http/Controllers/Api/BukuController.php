<?php

namespace App\Http\Controllers\Api;

//import Model "Post"
use App\Models\Buku;
use App\Models\Kategori;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

//import Resource "PostResource"

use App\Http\Resources\BukuResource;
//import Facade "Storage"
use Illuminate\Support\Facades\Storage;

//import Facade "Validator"
use Illuminate\Support\Facades\Validator;

class BukuController extends Controller
{
    /**
     * index
     *
     * @return void
     */
    public function index()
    {
        //get all posts
        $bukus = Buku::latest()->paginate(5);
        $bukus = Buku::with('kategori')->latest()->paginate(10);

        //return collection of posts as a resource
        return new BukuResource(true, 'List Data Buku', $bukus);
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
            'image'     => 'required|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'judul'     => 'required',
            'kode'   => 'required',
            'pengarang'   => 'required',
            'penerbit'   => 'required',
            'isbn' => 'required',
            'kategori_id'   => 'required',
            'stok'   => 'required',
        ]);

        //check if validation fails
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        //upload image
        $image = $request->file('image');
        $image->storeAs('public/bukus', $image->hashName());

        //create post
        $buku = Buku::create([
            'image'     => $image->hashName(),
            'judul'     => $request->judul,
            'kode'   => $request->kode,
            'pengarang'   => $request->pengarang,
            'penerbit'   => $request->penerbit,
            'isbn' => $request->isbn,
            'kategori_id'   => $request->kategori_id,
            'stok'   => $request->stok,

        ]);

        //return response
        return new BukuResource(true, 'Data Buku Berhasil Ditambahkan!', $buku);
    }

    /**
     * show
     *
     * @param  mixed $post
     * @return void
     */
    public function show($id)
    {
    $buku = Buku::with('kategori')->find($id);

    return new BukuResource(true, 'Detail Data Buku!', $buku);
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
            'image'     => 'required|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'judul'     => 'required',
            'kode'   => 'required',
            'pengarang'   => 'required',
            'penerbit'   => 'required',
            'isbn' => 'required',
            'kategori_id'   => 'required',
            'stok'   => 'required',
        ]);

        //check if validation fails
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        //find post by ID
        $buku = Buku::find($id);

        //check if image is not empty
        if ($request->hasFile('image')) {

            //upload image
            $image = $request->file('image');
            $image->storeAs('public/bukus', $image->hashName());

            //delete old image
            Storage::delete('public/bukus/'.basename($buku->image));

            //update post with new image
            $buku->update([
                'image'     => $image->hashName(),
                'judul'     => $request->judul,
                'kode'   => $request->kode,
                'pengarang' => $request->pengarang,
                'penerbit'=> $request->penerbit,
                'isbn' => $request->isbn,
                'kategori_id'=> $request->kategori_id,
                'stok'=> $request->stok,
            ]);

        } else {

            //update post without image
            $buku->update([
                'judul'     => $request->judul,
                'kode'   => $request->kode,
                'pengarang' => $request->pengarang,
                'penerbit'=> $request->penerbit,
                'isbn' => $request->isbn,
                'kategori_id'=> $request->kategori_id,
                'stok'=> $request->stok,
            ]);
        }

        //return response
        return new BukuResource(true, 'Data Siswa Berhasil Diubah!', $buku);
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
        $buku = Buku::find($id);

        //delete image
        Storage::delete('public/bukus/'.basename($buku->image));

        //delete post
        $buku->delete();

        //return response
        return new BukuResource(true, 'Data Siswa Berhasil Dihapus!', null);
    }
}