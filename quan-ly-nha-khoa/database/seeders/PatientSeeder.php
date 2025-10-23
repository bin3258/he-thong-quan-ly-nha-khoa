<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class PatientSeeder extends Seeder
{
    public function run(): void
    {
        $faker = Faker::create('vi_VN');

        for ($i = 1; $i <= 20; $i++) {
            DB::table('patients')->insert([
                'name' => $faker->name,
                'phone' => $faker->unique()->numerify('09########'),
                'email' => $faker->unique()->safeEmail,
                'status' => $faker->randomElement(['Đang điều trị', 'Hoàn thành']),
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        echo "✅ Đã tạo 20 bệnh nhân mẫu.\n";
    }
}
