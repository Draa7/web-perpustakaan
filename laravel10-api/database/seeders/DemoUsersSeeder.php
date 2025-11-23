<?php

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DemoUsersSeeder extends Seeder {
    public function run() {
        User::updateOrCreate(['email'=>'admin@gmail.com'],[
            'name'=>'Admin', 'password'=>Hash::make('password'), 'role'=>'admin'
        ]);
        User::updateOrCreate(['email'=>'siswa@gmail.com'],[
            'name'=>'Siswa', 'password'=>Hash::make('password'), 'role'=>'siswa'
        ]);
    }
}
