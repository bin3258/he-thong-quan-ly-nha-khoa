<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class AppointmentSeeder extends Seeder
{
    public function run(): void
    {
        $faker = Faker::create('vi_VN');

        $patientCount = DB::table('patients')->count();
        $serviceCount = DB::table('services')->count();

        if ($patientCount === 0 || $serviceCount === 0) {
            echo "❌ Vui lòng chạy PatientSeeder và ServiceSeeder trước!\n";
            return;
        }

        for ($i = 1; $i <= 1000; $i++) {
            DB::table('appointments')->insert([
                'patient_id' => DB::table('patients')->inRandomOrder()->value('id'),

                'service_id' => DB::table('services')->inRandomOrder()->value('id'),
                'date' => $faker->date('Y-m-d', '2025-12-31'),
                'time' => $faker->time('H:i:s'),
                'reason' => $faker->randomElement(['tái khám', 'nhổ răng', 'trám răng', 'khám tổng quát']),
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        echo "✅ Đã tạo 1000 lịch hẹn mẫu.\n";
    }
}
