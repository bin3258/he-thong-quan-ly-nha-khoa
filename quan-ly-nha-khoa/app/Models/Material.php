<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Material extends Model
{
    protected $fillable = [
        'name',
        'type',
        'unit',
        'stock',        // ✅ cột tồn kho thật trong DB
        'supplier',     // ✅ thêm để lưu tên nhà cung cấp
        'price',        // ✅ thêm để lưu đơn giá
        'expiry_date',
    ];

    public function imports()
    {
        return $this->hasMany(ImportMaterial::class);
    }

    public function exports()
    {
        return $this->hasMany(ExportMaterial::class);
    }
}
