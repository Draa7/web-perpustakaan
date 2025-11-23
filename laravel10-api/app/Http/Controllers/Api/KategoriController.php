<?php

namespace App\Http\Controllers\Api;

//import Model "Post"
use App\Models\Kategori;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

//import Resource "PostResource"
use App\Http\Resources\KategoriResource;

//import Facade "Storage"
use Illuminate\Support\Facades\Storage;

//import Facade "Validator"
use Illuminate\Support\Facades\Validator;

class KategoriController extends Controller
{
    /**
     * index
     *
     * @return void
     */
    public function index()
    {
        //get all posts
        $kategoris = Kategori::latest()->paginate(5);

        //return collection of posts as a resource
        return new KategoriResource(true, 'List Data Kategori', $kategoris);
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
            'name'   => 'required',
        ]);

        //create post
        $kategori = Kategori::create([
            'name'     => $request->name,
        ]);

        //return response
        return new KategoriResource(true, 'Data Kategori Berhasil Ditambahkan!', $kategori);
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
        $kategori = Kategori::find($id);

        //return single post as a resource
        return new KategoriResource(true, 'Detail Data Kategori!', $kategori);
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
        ]);

        //check if validation fails
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        //find post by ID
        $kategori = Kategori::find($id);

        //check if image is not empty
        if ($request->hasFile('image')) {

            //upload image
            $image = $request->file('image');
            $image->storeAs('public/kategoris', $image->hashName());

            //delete old image
            Storage::delete('public/kategoris/'.basename($kategori->image));

            //update post with new image
            $kategori->update([
                'image'     => $image->hashName(),
                'name'     => $request->name,
            ]);

        } else {

            //update post without image
            $kategori->update([
                'name'     => $request->name,
            ]);
        }

        //return response
        return new KategoriResource(true, 'Data Kategori Berhasil Diubah!', $kategori);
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
        $kategori = Kategori::find($id);

        //delete image
        Storage::delete('public/kategoris/'.basename($kategori->image));

        //delete post
        $kategori->delete();

        //return response
        return new KategoriResource(true, 'Data Kategori Berhasil Dihapus!', null);
    }
}