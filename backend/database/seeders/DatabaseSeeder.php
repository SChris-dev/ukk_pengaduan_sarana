<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create default Admin account
        User::create([
            'username' => 'admin',
            'password' => 'admin123',
            'name' => 'Administrator',
            'role' => 'admin',
            'kelas' => null,
        ]);

        // Create sample Siswa accounts
        User::create([
            'username' => '12345',
            'password' => 'siswa123',
            'name' => 'Budi Santoso',
            'role' => 'siswa',
            'kelas' => 'XII RPL 1',
        ]);

        User::create([
            'username' => '12346',
            'password' => 'siswa123',
            'name' => 'Siti Nurhaliza',
            'role' => 'siswa',
            'kelas' => 'XII RPL 2',
        ]);

        // Create sample Categories
        $categories = [
            'Infrastruktur',
            'Kebersihan',
            'Keamanan',
            'Fasilitas Belajar',
            'Lain-lain',
        ];

        foreach ($categories as $category) {
            Category::create(['name' => $category]);
        }
    }
}
