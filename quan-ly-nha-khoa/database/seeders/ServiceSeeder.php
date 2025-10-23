<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            ['name' => 'Khám tổng quát', 'description' => 'Khám định kỳ toàn bộ', 'type' => 'Nha khoa'],
            ['name' => 'Nhổ răng', 'description' => 'Nhổ răng sâu, răng khôn', 'type' => 'Nha khoa'],
            ['name' => 'Tẩy trắng răng', 'description' => 'Làm trắng răng thẩm mỹ', 'type' => 'Nha khoa'],
            ['name' => 'Trám răng', 'description' => 'Trám sâu răng', 'type' => 'Nha khoa'],
            ['name' => 'Cạo vôi răng', 'description' => 'Loại bỏ mảng bám', 'type' => 'Nha khoa'],
            ['name' => 'Niềng răng', 'description' => 'Chỉnh nha thẩm mỹ', 'type' => 'Nha khoa'],
            ['name' => 'Cắm implant', 'description' => 'Trồng răng giả', 'type' => 'Nha khoa'],
            ['name' => 'Tái khám', 'description' => 'Kiểm tra sau điều trị', 'type' => 'Tái khám'],
            ['name' => 'Khám lại', 'description' => 'Tái khám định kỳ', 'type' => 'Tái khám'],
            ['name' => 'Tư vấn', 'description' => 'Tư vấn điều trị', 'type' => 'Tái khám'],
        ];

        foreach ($services as $s) {
            DB::table('services')->insert(array_merge($s, [
                'created_at' => now(),
                'updated_at' => now(),
            ]));
        }

        echo "✅ Đã tạo 10 dịch vụ mẫu.\n";
    }
}
